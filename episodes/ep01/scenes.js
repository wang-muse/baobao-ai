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
var EPISODE={
 title:'第一集 · 英语半懂的我',
 scenes:[
 {text:'我英语不行。看见英文按钮，心里就发慌，怕点错了扣钱。',audio:'audio/scene1.mp3',
  svg:'<svg viewBox="0 0 360 520">'+bubble(30,30,150,'Settings','#2563eb')+bubble(190,20,140,'Redeem','#f97316','p2')+bubble(105,95,130,'Usage','#222','p3')
  +'<g transform="rotate(7 180 330)">'+man(180,330,1.5,'me','worried')+'</g>'
  +'<path class="draw d3" d="M60 470 Q180 440 300 470" fill="none" stroke="#f97316" stroke-width="5" stroke-linecap="round"/></svg>'},
 {text:'人家说，写提示词要用英文，效果才好。我写不出来啊，憋半天，就憋出一个 cat。',audio:'audio/scene2.mp3',
  svg:'<svg viewBox="0 0 360 520">'+man(95,150,1.1,'me','stuck')
  +'<g class="sweat"><path d="M150 70 q10 16 0 24 q-10 -8 0 -24" fill="#93c5fd" stroke="#2563eb" stroke-width="3"/></g>'
  +'<text class="pop" x="95" y="55" font-size="34" font-weight="900" text-anchor="middle" fill="#f97316">… …</text>'
  +'<g class="pop"><rect x="185" y="60" width="140" height="260" rx="20" fill="#fff" stroke="#222" stroke-width="5"/>'
  // 歪猫：两只耳朵认得出
  +'<path class="draw d2" d="M222 238 Q212 195 238 178 L232 148 L258 168 Q282 156 300 176 L318 150 L316 184 Q334 205 322 238 Q300 268 268 262 Q232 262 222 238" fill="none" stroke="#222" stroke-width="5" stroke-linejoin="round"/>'
  +'<path d="M240 170 L238 158 L250 166 M302 170 L310 158 L312 174" fill="#fdba74" stroke="#222" stroke-width="3"/>'
  +'<circle cx="255" cy="212" r="4.5" fill="#222"/><circle cx="292" cy="210" r="4.5" fill="#222"/>'
  +'<path d="M266 232 Q274 240 284 231 M238 226 L218 220 M240 238 L222 240 M308 224 L326 216" fill="none" stroke="#f97316" stroke-width="3.5" stroke-linecap="round"/></g>'
  +bubble(105,352,150,'cat …','#2563eb','p3')+'</svg>'},
 {text:'后来我想通了。写不出，我就说中文，让它帮我翻。它翻，我复制，这不就完了吗？',audio:'audio/scene3.mp3',
  svg:'<svg viewBox="0 0 360 520">'
  +'<g class="pop"><circle cx="85" cy="58" r="20" fill="#fef08a" stroke="#f97316" stroke-width="4"/><path d="M78 82 h14 M80 90 h10" stroke="#222" stroke-width="4" stroke-linecap="round"/><path d="M52 40 L42 30 M118 40 L128 30 M85 26 L85 12" stroke="#f97316" stroke-width="4" stroke-linecap="round"/></g>'
  +man(85,185,1.05,'me','happy')+man(275,185,1.05,'ai','happy')
  +'<g class="pop floaty"><rect x="118" y="248" width="124" height="76" rx="8" fill="#fef08a" stroke="#222" stroke-width="4" transform="rotate(-3 180 286)"/>'
  +'<text x="180" y="296" font-size="25" font-weight="800" text-anchor="middle">小猫在海边</text></g>'
  +'<g class="arrowmove"><path d="M125 338 Q180 362 235 338" fill="none" stroke="#f97316" stroke-width="7" stroke-linecap="round"/>'
  +'<path d="M220 326 L237 338 L218 350" fill="none" stroke="#f97316" stroke-width="7" stroke-linecap="round"/></g>'
  +bubble(55,368,250,'a cat at the beach','#2563eb','p3')+'</svg>'},
 {text:'你看，就这么一句英文，海边的小猫就出来了。我一个单词没背，图照样画。',audio:'audio/scene4.mp3',
  svg:'<div class="reveal-wrap"><img class="reveal-line" src="../../assets/cat-beach-line.jpg" alt="海边小猫线稿"><img class="reveal-color" src="../../assets/cat-beach-color.jpg" alt="海边小猫彩色"><div class="pen">✏️</div></div>'
  +'<svg viewBox="0 0 360 520" style="position:absolute;inset:0">'+man(62,105,0.8,'me','wow')+'</svg>'},
 {text:'用多了，顺便还记住几个词。不是背的，是用熟的，跟认邻居一个道理。',audio:'audio/scene5.mp3',
  svg:'<svg viewBox="0 0 360 520">'
  +'<path class="draw" d="M25 60 L335 60 M25 60 L25 330 M335 60 L335 330" fill="none" stroke="#222" stroke-width="4"/>'
  +'<g class="pop floaty"><rect x="55" y="95" width="250" height="72" rx="8" fill="#fef08a" stroke="#222" stroke-width="4" transform="rotate(-2 180 131)"/>'
  +'<text x="180" y="143" font-size="34" font-weight="800" text-anchor="middle">cat = 小猫</text></g>'
  +'<g class="pop p2 floaty"><rect x="45" y="195" width="270" height="72" rx="8" fill="#fff" stroke="#2563eb" stroke-width="4" transform="rotate(2 180 231)"/>'
  +'<text x="180" y="243" font-size="34" font-weight="800" text-anchor="middle">beach = 海边</text></g>'
  +man(180,430,1.0,'me','proud')+'</svg>'},
 {text:'所以啊，英语半懂，也能玩。AI没那么玄乎，就是个新邻居，慢慢处。',audio:'audio/scene6.mp3',
  svg:'<svg viewBox="0 0 360 520">'+man(180,190,1.6,'ai','happy')
  +'<g class="breathe"><ellipse class="draw d2" cx="180" cy="395" rx="150" ry="58" fill="none" stroke="#f97316" stroke-width="7"/>'
  +'<text class="pop p3" x="180" y="412" font-size="44" font-weight="900" text-anchor="middle" fill="#222">没那么玄乎</text></g>'
  +'<text x="180" y="490" font-size="24" font-weight="700" text-anchor="middle" fill="#2563eb">抱抱AI · 慢慢处 🤗</text></svg>'}
 ]};
