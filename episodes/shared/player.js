// 抱抱AI 白板动画播放器（模板，勿改逻辑；新一集只换 scenes.js 和 audio/）
// 以音频时长推进；字幕按句高亮（按字数比例）；图片揭开时长对齐音频。
(function(){
  var stage=document.getElementById('stage');
  var sub=document.getElementById('subtitle');
  var overlay=document.getElementById('overlay');
  var playBtn=document.getElementById('playBtn');
  var progress=document.getElementById('progress');
  var audio=new Audio();
  var idx=-1, playing=false, sents=[];
  EPISODE.scenes.forEach(function(s){
    var d=document.createElement('div');d.className='scene';d.innerHTML=s.svg;stage.insertBefore(d,sub);
  });
  var sceneEls=stage.querySelectorAll('.scene');
  function splitSentences(t){
    var m=t.match(/[^。？！…]+[。？！…]?/g);return m?m.filter(function(x){return x.trim()}):[t];
  }
  function show(i){
    sceneEls.forEach(function(el,j){el.classList.toggle('active',j===i)});
    sents=splitSentences(EPISODE.scenes[i].text);
    sub.innerHTML=sents.map(function(s){return '<span class="sub-sent">'+s+'</span>'}).join('');
    progress.textContent='第 '+(i+1)+' / '+EPISODE.scenes.length+' 幕';
  }
  audio.addEventListener('loadedmetadata',function(){
    if(idx>=0)sceneEls[idx].style.setProperty('--reveal-dur',audio.duration+'s');
  });
  audio.addEventListener('timeupdate',function(){
    if(!audio.duration||!sents.length)return;
    var total=sents.reduce(function(a,s){return a+s.length},0),acc=0,cur=sents.length-1;
    for(var k=0;k<sents.length;k++){acc+=sents[k].length;if(audio.currentTime/audio.duration<=acc/total){cur=k;break}}
    sub.querySelectorAll('.sub-sent').forEach(function(el,j){el.classList.toggle('on',j<=cur)});
  });
  function playScene(i){idx=i;show(i);audio.src=EPISODE.scenes[i].audio;audio.play();}
  audio.addEventListener('ended',function(){
    if(idx+1<EPISODE.scenes.length){playScene(idx+1);}
    else{playing=false;playBtn.textContent='↻ 再看一遍';overlay.classList.remove('hidden');progress.textContent='播完啦 🤗';}
  });
  playBtn.addEventListener('click',function(){
    if(playing)return;playing=true;overlay.classList.add('hidden');playScene(0);
  });
  var q=new URLSearchParams(location.search).get('scene');
  if(q){var n=Math.min(Math.max(parseInt(q,10)||1,1),EPISODE.scenes.length);show(n-1);
    sub.querySelectorAll('.sub-sent').forEach(function(el){el.classList.add('on')});
    overlay.classList.add('hidden');}
  else{show(0);sub.textContent='点播放，咱们慢慢看。';}
  progress.textContent='共 '+EPISODE.scenes.length+' 幕';
})();
