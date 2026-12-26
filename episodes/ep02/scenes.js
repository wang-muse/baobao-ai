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
function card(name,label,phon,co,dly,wide){
 return '<div class="icon-card '+(wide?'wide ':'')+(dly||'')+'"><div class="icon-tile">'
 +'<img class="color" src="../../assets/icons/'+name+'-color.jpg" alt="'+label+'">'
 +'<img class="line" src="../../assets/icons/'+name+'-line.jpg" alt="">'
 +'</div><div class="lbl"><div class="icon-name">'+label+'</div>'
 +(phon?'<div class="icon-phon">'+phon+'</div>':'')
 +'<div class="icon-co">'+co+'</div></div></div>';
}
function manSvg(x){return '<svg viewBox="0 0 360 150" style="width:100%;height:110px">'+man(x,82,0.82,'ai','happy')+'</svg>';}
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
  svg:manSvg(180)+'<div class="icon-row">'
  +card('chatgpt','ChatGPT','恰特吉匹梯','OpenAI 家','',1)
  +card('muse','Muse','缪斯','Meta 家','dly1',1)+'</div>'},
 {text:'Anthropic家的叫Claude（克劳德）。Google家的叫Gemini（杰米奈）。X家的叫Grok（格罗克），就是马斯克那个。',audio:'audio/scene3.mp3',
  svg:manSvg(180)+'<div class="icon-row">'
  +card('claude','Claude','克劳德','Anthropic 家','')
  +card('gemini','Gemini','杰米奈','Google 家','dly1')
  +card('grok','Grok','格罗克','X 家','dly2')+'</div>'},
 {text:'咱们中国的也有。DeepSeek（迪普西克），深度求索。豆包，字节跳动的。Kimi（基米），月之暗面的。',audio:'audio/scene4.mp3',
  svg:manSvg(180)+'<div class="icon-row">'
  +card('deepseek','DeepSeek','迪普西克','深度求索','')
  +card('doubao','豆包','','字节跳动','dly1')
  +card('kimi','Kimi','基米','月之暗面','dly2')+'</div>'},
 {text:'八个邻居，记不住没关系。以后在手机上看见图标，认得出来就行。',audio:'audio/scene5.mp3',
  svg:'<div class="family">'
  +card('chatgpt','ChatGPT','','','')+card('muse','Muse','','','')+card('claude','Claude','','','')
  +card('gemini','Gemini','','','')+'<svg viewBox="0 0 200 200" style="width:100%">'+man(100,105,1.05,'ai','happy')+'</svg>'+card('grok','Grok','','','')
  +card('deepseek','DeepSeek','','','')+card('doubao','豆包','','','')+card('kimi','Kimi','','','')
  +'</div>'},
 {text:'认准一个，先处起来。抱抱AI，慢慢处。',audio:'audio/scene6.mp3',
  svg:'<svg viewBox="0 0 360 520">'+man(180,190,1.6,'ai','happy')
  +'<g class="breathe"><ellipse class="draw d2" cx="180" cy="368" rx="150" ry="58" fill="none" stroke="#f97316" stroke-width="7"/>'
  +'<text class="pop p3" x="180" y="385" font-size="44" font-weight="900" text-anchor="middle" fill="#222">没那么玄乎</text></g>'
  +'<text x="180" y="442" font-size="24" font-weight="700" text-anchor="middle" fill="#2563eb">抱抱AI · 慢慢处</text></svg>'}
 ]};
