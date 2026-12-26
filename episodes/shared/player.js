// 抱抱AI 白板动画播放器（模板，勿改逻辑；新一集只换 scenes.js 和 audio/）
// 以音频时长推进：每幕音频播完（onended）才进下一幕，不写死秒数。
(function(){
  var stage=document.getElementById('stage');
  var sub=document.getElementById('subtitle');
  var overlay=document.getElementById('overlay');
  var playBtn=document.getElementById('playBtn');
  var progress=document.getElementById('progress');
  var audio=new Audio();
  var idx=-1, playing=false;
  EPISODE.scenes.forEach(function(s,i){
    var d=document.createElement('div');d.className='scene';d.innerHTML=s.svg;stage.insertBefore(d,sub);
  });
  var sceneEls=stage.querySelectorAll('.scene');
  function show(i){
    sceneEls.forEach(function(el,j){el.classList.toggle('active',j===i)});
    sub.textContent=EPISODE.scenes[i].text;
    progress.textContent='第 '+(i+1)+' / '+EPISODE.scenes.length+' 幕';
  }
  function playScene(i){
    idx=i; show(i);
    audio.src=EPISODE.scenes[i].audio;
    audio.play();
  }
  audio.addEventListener('ended',function(){
    if(idx+1<EPISODE.scenes.length){playScene(idx+1);}
    else{playing=false;playBtn.textContent='↻ 再看一遍';overlay.classList.remove('hidden');progress.textContent='播完啦 🤗';}
  });
  playBtn.addEventListener('click',function(){
    if(playing)return; playing=true;
    overlay.classList.add('hidden');
    playScene(0);
  });
  show(0); sub.textContent='点播放，咱们慢慢看。';
  progress.textContent='共 '+EPISODE.scenes.length+' 幕';
})();
