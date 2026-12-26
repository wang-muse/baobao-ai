// 第一集《英语半懂的我》内容文件：台词 + 画面 + 音频路径。
// 固定设定：「我」=没天线、几根头发；AI抱抱=天线+橙色腮红。每集都用这个区分。
function face(mood){
  var eyes,mouth,brows='';
  if(mood==='worried'){brows='<path d="M-20 -23 L-4 -31 M20 -23 L4 -31" stroke="#222" stroke-width="4" stroke-linecap="round"/>';
    eyes='<circle class="blink" cx="-11" cy="-14" r="4" fill="#222"/><circle class="blink" cx="11" cy="-14" r="4" fill="#222"/>';
    mouth='<path d="M-8 3 Q-4 -1 0 3 Q4 7 8 3" fill="none" stroke="#222" stroke-width="4" stroke-linecap="round"/>';}
  else if(mood==='stuck'){brows='<path d="M-20 -26 L-4 -31 M20 -26 L4 -31" stroke="#222" stroke-width="4.5" stroke-linecap="round"/>';
    eyes='<path d="M-17 -13 L-5 -13 M5 -13 L17 -13" stroke="#222" stroke-width="4" stroke-linecap="round"/>';
    mouth='<path d="M-8 5 L8 5" stroke="#222" stroke-width="4" stroke-linecap="round"/>';}
  else if(mood==='wow'){brows='<path d="M-20 -32 Q-11 -37 -3 -32 M3 -32 Q11 -37 20 -32" fill="none" stroke="#222" stroke-width="4" stroke-linecap="round"/>';
    eyes='<circle cx="-11" cy="-14" r="7" fill="#fff" stroke="#222" stroke-width="3.5"/><circle cx="11" cy="-14" r="7" fill="#fff" stroke="#222" stroke-width="3.5"/><circle cx="-11" cy="-14" r="3" fill="#222"/><circle cx="11" cy="-14" r="3" fill="#222"/>';
    mouth='<circle cx="0" cy="4" r="7" fill="#fff" stroke="#222" stroke-width="4"/>';}
  else if(mood==='proud'||mood==='happy'){brows='<path d="M-20 -30 Q-11 -35 -3 -30 M3 -30 Q11 -35 20 -30" fill="none" stroke="#222" stroke-width="4" stroke-linecap="round"/>';
    eyes='<path d="M-18 -13 Q-11 -20 -4 -13 M4 -13 Q11 -20 18 -13" fill="none" stroke="#222" stroke-width="4.5" stroke-linecap="round"/>';
    mouth='<path d="M-12 -1 Q0 12 12 -1" fill="none" stroke="#222" stroke-width="4.5" stroke-linecap="round"/>';}
  else{eyes='<circle class="blink" cx="-11" cy="-14" r="4" fill="#222"/><circle class="blink" cx="11" cy="-14" r="4" fill="#222"/>';
    mouth='<path d="M-10 -2 Q0 7 10 -2" fill="none" stroke="#222" stroke-width="4" stroke-linecap="round"/>';}
  return brows+eyes+mouth;
}
function man(x,y,s,who,mood){
  var head = who==='ai'
    ? '<path d="M0 -56 L0 -42" stroke="#222" stroke-width="5" stroke-linecap="round"/><circle cx="0" cy="-60" r="7" fill="#f97316" stroke="#222" stroke-width="4"/>'
    : '<path d="M-16 -40 Q-12 -56 -4 -46 M-4 -44 Q0 -60 6 -46 M8 -43 Q14 -55 18 -42" fill="none" stroke="#222" stroke-width="4.5" stroke-linecap="round"/>';
  var cheeks = who==='ai' ? '<circle cx="-22" cy="-3" r="8" fill="#fdba74"/><circle cx="22" cy="-3" r="8" fill="#fdba74"/>' : '';
  return '<g transform="translate('+x+','+y+') scale('+s+')"><g class="bob">'+head
  +'<circle cx="0" cy="-12" r="32" fill="#fff" stroke="#222" stroke-width="5"/>'+face(mood)+cheeks
  +'<path d="M-24 34 Q-52 24 -62 -6 M24 34 Q52 24 62 -6" fill="none" stroke="#222" stroke-width="6" stroke-linecap="round"/>'
  +'<path d="M-20 58 Q0 42 20 58" fill="none" stroke="#2563eb" stroke-width="6" stroke-linecap="round"/></g></g>';
}
function bubble(x,y,w,text,color,cls){
  return '<g class="pop '+(cls||'')+'"><g class="shake">'+'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="52" rx="16" fill="#fff" stroke="'+color+'" stroke-width="4"/>'
  +'<text x="'+(x+w/2)+'" y="'+(y+35)+'" font-size="26" font-weight="700" text-anchor="middle" fill="#222">'+text+'</text></g></g>';
}
// 八个AI图标：照官方形状手绘（非官方logo文件），线稿描画+上色
function icon(name,x,y,s,dly){
  var d=dly||'', inner='';
  if(name==='chatgpt'){
    inner='<path class="icon-draw '+d+'" d="M0 -38 L33 -19 L34 19 L2 39 L-33 20 L-35 -18 Z M0 -38 L0 -8 L27 8 M33 -19 L6 -3 L7 28 M34 19 L7 10 L-20 26 M2 39 L-2 10 L-29 -5 M-33 20 L-6 4 L-8 -27 M-35 -18 L-7 -10 L19 -25" fill="none" stroke="#222" stroke-width="5" stroke-linejoin="round"/>'
    +'<path class="icon-fill '+d+'" d="M0 -38 L33 -19 L34 19 L2 39 L-33 20 L-35 -18 Z" fill="#10a37f" opacity="0"/>';
  }else if(name==='muse'){
    inner='<path class="icon-draw '+d+'" d="M-38 14 Q-40 -22 -12 -24 Q8 -25 14 -2 Q19 18 34 16 Q50 13 44 -10 Q39 -28 22 -24" fill="none" stroke="#222" stroke-width="6" stroke-linecap="round"/>'
    +'<path class="icon-fill '+d+'" d="M-38 14 Q-40 -22 -12 -24 Q8 -25 14 -2 Q19 18 34 16 Q50 13 44 -10" fill="none" stroke="#2563eb" stroke-width="7" stroke-linecap="round"/>';
  }else if(name==='claude'){
    var rays='';for(var i=0;i<12;i++){var a=i*Math.PI/6;rays+='<path class="icon-draw '+d+'" d="M'+(Math.cos(a)*12).toFixed(1)+' '+(Math.sin(a)*12).toFixed(1)+' L'+(Math.cos(a)*38).toFixed(1)+' '+(Math.sin(a)*38).toFixed(1)+'" stroke="#222" stroke-width="6" stroke-linecap="round"/>';}
    inner=rays+'<g class="icon-fill '+d+'">'+rays.replaceAll('#222','#d97757')+'</g>';
  }else if(name==='gemini'){
    inner='<path class="icon-draw '+d+'" d="M0 -42 Q7 -10 42 0 Q7 10 0 42 Q-7 10 -42 0 Q-7 -10 0 -42 Z" fill="none" stroke="#222" stroke-width="5" stroke-linejoin="round"/>'
    +'<path class="icon-fill '+d+'" d="M0 -42 Q7 -10 42 0 Q7 10 0 42 Q-7 10 -42 0 Q-7 -10 0 -42 Z" fill="#4796e3"/>';
  }else if(name==='grok'){
    inner='<path class="icon-draw '+d+'" d="M-34 -36 L36 34 M34 -36 L-36 34" fill="none" stroke="#222" stroke-width="11" stroke-linecap="round"/>'
    +'<g class="icon-fill '+d+'"><circle cx="-13" cy="-22" r="9" fill="#fff" stroke="#222" stroke-width="4"/><circle cx="15" cy="-22" r="9" fill="#fff" stroke="#222" stroke-width="4"/><circle cx="-9" cy="-20" r="3.5" fill="#222"/><circle cx="19" cy="-20" r="3.5" fill="#222"/></g>';
  }else if(name==='deepseek'){
    inner='<path class="icon-draw '+d+'" d="M-42 6 Q-30 -26 8 -28 Q38 -28 44 -8 L52 -26 Q56 -4 44 8 Q30 30 -8 28 Q-38 24 -42 6 Z M-18 18 Q-6 26 12 20" fill="none" stroke="#222" stroke-width="5" stroke-linejoin="round"/>'
    +'<path class="icon-fill '+d+'" d="M-42 6 Q-30 -26 8 -28 Q38 -28 44 -8 L52 -26 Q56 -4 44 8 Q30 30 -8 28 Q-38 24 -42 6 Z" fill="#4d6bfe"/>'
    +'<circle class="icon-fill '+d+'" cx="24" cy="-8" r="4" fill="#fff"/>';
  }else if(name==='doubao'){
    inner='<path class="icon-draw '+d+'" d="M-38 22 Q-42 -14 -14 -26 Q-10 -38 2 -32 Q14 -40 20 -26 Q44 -14 38 22 Q20 34 0 33 Q-24 34 -38 22 Z M-16 -24 Q0 -12 16 -24" fill="none" stroke="#222" stroke-width="5" stroke-linejoin="round"/>'
    +'<path class="icon-fill '+d+'" d="M-38 22 Q-42 -14 -14 -26 Q-10 -38 2 -32 Q14 -40 20 -26 Q44 -14 38 22 Q20 34 0 33 Q-24 34 -38 22 Z" fill="#fff7e6"/>'
    +'<g class="icon-fill '+d+'"><rect x="18" y="-52" width="38" height="28" rx="12" fill="#f97316" stroke="#222" stroke-width="3.5"/><path d="M28 -25 L24 -14 L40 -24" fill="#f97316" stroke="#222" stroke-width="3.5"/><circle cx="30" cy="-38" r="3" fill="#fff"/><circle cx="40" cy="-38" r="3" fill="#fff"/><circle cx="50" cy="-38" r="3" fill="#fff"/></g>';
  }else if(name==='kimi'){
    inner='<path class="icon-draw '+d+'" d="M26 -38 Q-22 -30 -26 2 Q-28 34 24 40 Q-6 24 -4 -2 Q-2 -26 26 -38 Z" fill="none" stroke="#222" stroke-width="5" stroke-linejoin="round"/>'
    +'<path class="icon-fill '+d+'" d="M26 -38 Q-22 -30 -26 2 Q-28 34 24 40 Q-6 24 -4 -2 Q-2 -26 26 -38 Z" fill="#222"/>'
    +'<text class="icon-fill '+d+'" x="34" y="18" font-size="44" font-weight="900" fill="#222">K</text>';
  }
  return '<g transform="translate('+x+','+y+') scale('+s+')">'+inner+'</g>';
}
function label(x,y,name,phon,dly){
  return '<g class="icon-label '+(dly||'')+'"><text x="'+x+'" y="'+y+'" font-size="25" font-weight="800" text-anchor="middle" fill="#222">'+name+'</text>'
  +(phon?'<text x="'+x+'" y="'+(y+26)+'" font-size="19" text-anchor="middle" fill="#666">'+phon+'</text>':'')+'</g>';
}
var EPISODE={
 title:'第二集 · 先认认邻居们',
 scenes:[
 {text:'上一集说，AI就是个新邻居。今天，挨个认认门。',audio:'audio/scene1.mp3',
  svg:'<svg viewBox="0 0 360 520">'
  +'<g class="pop"><rect x="150" y="55" width="180" height="330" rx="10" fill="#fff" stroke="#222" stroke-width="6"/><circle cx="305" cy="225" r="9" fill="#f97316" stroke="#222" stroke-width="4"/><path d="M175 90 L305 90 L305 180 L175 180 Z" fill="#fef08a" stroke="#222" stroke-width="4"/></g>'
  +man(78,300,1.15,'ai','happy')
  +'<g class="pop p2">'+man(215,150,0.62,'me','happy')+'</g><g class="pop p3">'+man(285,150,0.62,'ai','proud')+'</g>'
  +'<text class="pop p2" x="128" y="215" font-size="30" font-weight="900" fill="#f97316">咚咚咚</text></svg>'},
 {text:'最出名的，ChatGPT（恰特吉匹梯），OpenAI家的。帮我搭这个网站的这位，叫Muse（缪斯），Meta家的，就是脸书那个公司。',audio:'audio/scene2.mp3',
  svg:'<svg viewBox="0 0 360 520">'+man(62,105,0.85,'ai','happy')
  +icon('chatgpt',115,245,1.25,'')+label(115,330,'ChatGPT','恰特吉匹梯','')
  +icon('muse',255,245,1.25,'dly1')+label(255,330,'Muse','缪斯','dly1')
  +'<text x="180" y="430" font-size="23" font-weight="700" text-anchor="middle" fill="#666">OpenAI 家 · Meta 家</text></svg>'},
 {text:'Anthropic家的叫Claude（克劳德）。Google家的叫Gemini（杰米奈）。X家的叫Grok（格罗克），就是马斯克那个。',audio:'audio/scene3.mp3',
  svg:'<svg viewBox="0 0 360 520">'+man(180,92,0.8,'ai','happy')
  +icon('claude',68,240,1.0,'')+label(68,318,'Claude','克劳德','')
  +icon('gemini',180,240,1.0,'dly1')+label(180,318,'Gemini','杰米奈','dly1')
  +icon('grok',292,240,1.0,'dly2')+label(292,318,'Grok','格罗克','dly2')
  +'<text x="180" y="415" font-size="22" font-weight="700" text-anchor="middle" fill="#666">Anthropic · Google · X</text></svg>'},
 {text:'咱们中国的也有。DeepSeek（迪普西克），深度求索。豆包，字节跳动的。Kimi（基米），月之暗面的。',audio:'audio/scene4.mp3',
  svg:'<svg viewBox="0 0 360 520">'+man(180,92,0.8,'ai','happy')
  +icon('deepseek',68,240,0.95,'')+label(68,318,'DeepSeek','迪普西克','')
  +icon('doubao',180,240,0.95,'dly1')+label(180,318,'豆包','','dly1')
  +icon('kimi',292,240,0.95,'dly2')+label(292,318,'Kimi','基米','dly2')
  +'<text x="180" y="415" font-size="22" font-weight="700" text-anchor="middle" fill="#666">深度求索 · 字节跳动 · 月之暗面</text></svg>'},
 {text:'八个邻居，记不住没关系。以后在手机上看见图标，认得出来就行。',audio:'audio/scene5.mp3',
  svg:'<svg viewBox="0 0 360 520">'
  +icon('chatgpt',62,105,0.78,'')+icon('muse',180,105,0.78,'')+icon('claude',298,105,0.78,'')
  +icon('gemini',62,235,0.78,'')+man(180,235,0.95,'ai','happy')+icon('grok',298,235,0.78,'')
  +icon('deepseek',62,365,0.78,'')+icon('doubao',180,365,0.78,'')+icon('kimi',298,365,0.78,'')
  +'</svg>'},
 {text:'认准一个，先处起来。抱抱AI，慢慢处。',audio:'audio/scene6.mp3',
  svg:'<svg viewBox="0 0 360 520">'+man(180,190,1.6,'ai','happy')
  +'<g class="breathe"><ellipse class="draw d2" cx="180" cy="368" rx="150" ry="58" fill="none" stroke="#f97316" stroke-width="7"/>'
  +'<text class="pop p3" x="180" y="385" font-size="44" font-weight="900" text-anchor="middle" fill="#222">没那么玄乎</text></g>'
  +'<text x="180" y="442" font-size="24" font-weight="700" text-anchor="middle" fill="#2563eb">抱抱AI · 慢慢处</text></svg>'}
 ]};
