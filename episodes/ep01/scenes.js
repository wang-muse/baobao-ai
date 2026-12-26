// 第一集《英语半懂的我》内容文件：台词 + 画面 + 音频路径。
// 第二集做法：复制 ep01 文件夹改名 ep02，只改这个文件和 audio/ 里的音频，index.html 改标题即可。
function man(x,y,s,extra){
  return '<g transform="translate('+x+','+y+') scale('+s+')" '+(extra||'')+'>'
  +'<path class="draw" d="M0 -58 L0 -42" stroke="#222" stroke-width="5" stroke-linecap="round"/>'
  +'<circle cx="0" cy="-62" r="7" fill="#f97316" stroke="#222" stroke-width="4"/>'
  +'<circle cx="0" cy="-12" r="32" fill="#fff" stroke="#222" stroke-width="5"/>'
  +'<circle cx="-11" cy="-16" r="4" fill="#222"/><circle cx="11" cy="-16" r="4" fill="#222"/>'
  +'<path d="M-10 -2 Q0 6 10 -2" fill="none" stroke="#222" stroke-width="4" stroke-linecap="round"/>'
  +'<circle cx="-22" cy="-4" r="8" fill="#fdba74"/><circle cx="22" cy="-4" r="8" fill="#fdba74"/>'
  +'<path class="draw d2" d="M-24 34 Q-52 24 -62 -6 M24 34 Q52 24 62 -6" fill="none" stroke="#222" stroke-width="6" stroke-linecap="round"/>'
  +'<path d="M-20 58 Q0 42 20 58" fill="none" stroke="#2563eb" stroke-width="6" stroke-linecap="round"/></g>';
}
function bubble(x,y,w,text,color,cls){
  return '<g class="pop '+(cls||'')+'"><rect x="'+x+'" y="'+y+'" width="'+w+'" height="52" rx="16" fill="#fff" stroke="'+color+'" stroke-width="4"/>'
  +'<text x="'+(x+w/2)+'" y="'+(y+35)+'" font-size="26" font-weight="700" text-anchor="middle" fill="#222">'+text+'</text></g>';
}
var EPISODE={
 title:'第一集 · 英语半懂的我',
 scenes:[
 {text:'我英语不行。看见英文按钮，心里就发慌，怕点错了扣钱。',audio:'audio/scene1.mp3',
  svg:'<svg viewBox="0 0 360 520">'+bubble(30,30,150,'Settings','#2563eb')+bubble(190,20,140,'Redeem','#f97316','p2')+bubble(105,95,130,'Usage','#222','p3')
  +'<g transform="rotate(7 180 330)">'+man(180,330,1.5)+'</g>'
  +'<path class="draw d3" d="M60 470 Q180 440 300 470" fill="none" stroke="#f97316" stroke-width="5" stroke-linecap="round"/></svg>'},
 {text:'人家说，写提示词要用英文，效果才好。我写不出来啊，憋半天，就憋出一个 cat。',audio:'audio/scene2.mp3',
  svg:'<svg viewBox="0 0 360 520">'+man(95,150,1.1)
  +'<g class="pop"><rect x="185" y="60" width="140" height="260" rx="20" fill="#fff" stroke="#222" stroke-width="5"/>'
  +'<path class="draw d2" d="M215 210 Q225 160 255 165 L245 140 L270 158 Q300 150 305 185 Q330 200 310 235 Q285 265 250 250 Q215 240 215 210" fill="none" stroke="#222" stroke-width="5" stroke-linecap="round"/>'
  +'<circle cx="255" cy="200" r="4" fill="#222"/><circle cx="285" cy="198" r="4" fill="#222"/>'
  +'<path d="M262 222 Q272 230 282 220" fill="none" stroke="#f97316" stroke-width="4" stroke-linecap="round"/></g>'
  +bubble(105,380,150,'cat …','#2563eb','p3')+'</svg>'},
 {text:'后来我想通了。写不出，我就说中文，让它帮我翻。它翻，我复制，这不就完了吗？',audio:'audio/scene3.mp3',
  svg:'<svg viewBox="0 0 360 520">'+man(85,170,1.05)+man(275,170,1.05)
  +'<g class="pop"><rect x="118" y="240" width="124" height="76" rx="8" fill="#fef08a" stroke="#222" stroke-width="4" transform="rotate(-3 180 278)"/>'
  +'<text x="180" y="288" font-size="25" font-weight="800" text-anchor="middle">小猫在海边</text></g>'
  +'<path class="draw d2" d="M130 350 Q180 385 230 350" fill="none" stroke="#f97316" stroke-width="6" stroke-linecap="round"/>'
  +'<path d="M218 338 L232 350 L216 360" fill="none" stroke="#f97316" stroke-width="6" stroke-linecap="round"/>'
  +bubble(55,405,250,'a cat at the beach','#2563eb','p3')+'</svg>'},
 {text:'你看，就这么一句英文，海边的小猫就出来了。我一个单词没背，图照样画。',audio:'audio/scene4.mp3',
  svg:'<svg viewBox="0 0 360 520">'
  +'<g class="pop"><circle cx="290" cy="95" r="42" fill="#fef08a" stroke="#f97316" stroke-width="5"/>'
  +'<path d="M290 30 L290 14 M235 55 L224 42 M345 55 L356 42" stroke="#f97316" stroke-width="5" stroke-linecap="round"/></g>'
  +'<path class="draw" d="M10 360 Q70 330 130 360 T250 360 T370 360" fill="none" stroke="#2563eb" stroke-width="6" stroke-linecap="round"/>'
  +'<path class="draw d2" d="M10 405 Q70 378 130 405 T250 405 T370 405" fill="none" stroke="#2563eb" stroke-width="5" stroke-linecap="round"/>'
  +'<g class="pop p2 bob"><ellipse cx="175" cy="285" rx="62" ry="48" fill="#fff" stroke="#222" stroke-width="5"/>'
  +'<path d="M132 252 L124 214 L158 238 M218 252 L226 214 L192 238" fill="#fff" stroke="#222" stroke-width="5" stroke-linejoin="round"/>'
  +'<circle cx="152" cy="282" r="6" fill="#222"/><circle cx="198" cy="282" r="6" fill="#222"/>'
  +'<path d="M165 302 Q175 312 185 302" fill="none" stroke="#f97316" stroke-width="5" stroke-linecap="round"/>'
  +'<circle cx="128" cy="300" r="10" fill="#fdba74"/><circle cx="222" cy="300" r="10" fill="#fdba74"/>'
  +'<path d="M232 300 Q272 285 262 245" fill="none" stroke="#222" stroke-width="6" stroke-linecap="round"/></g>'
  +man(70,120,0.85)+'</svg>'},
 {text:'用多了，顺便还记住几个词。不是背的，是用熟的，跟认邻居一个道理。',audio:'audio/scene5.mp3',
  svg:'<svg viewBox="0 0 360 520">'
  +'<path class="draw" d="M25 60 L335 60 M25 60 L25 330 M335 60 L335 330" fill="none" stroke="#222" stroke-width="4"/>'
  +'<g class="pop"><rect x="55" y="95" width="250" height="72" rx="8" fill="#fef08a" stroke="#222" stroke-width="4" transform="rotate(-2 180 131)"/>'
  +'<text x="180" y="143" font-size="34" font-weight="800" text-anchor="middle">cat = 小猫</text></g>'
  +'<g class="pop p2"><rect x="45" y="195" width="270" height="72" rx="8" fill="#fff" stroke="#2563eb" stroke-width="4" transform="rotate(2 180 231)"/>'
  +'<text x="180" y="243" font-size="34" font-weight="800" text-anchor="middle">beach = 海边</text></g>'
  +man(180,430,1.0)+'</svg>'},
 {text:'所以啊，英语半懂，也能玩。AI没那么玄乎，就是个新邻居，慢慢处。',audio:'audio/scene6.mp3',
  svg:'<svg viewBox="0 0 360 520">'+man(180,190,1.6)
  +'<ellipse class="draw d2" cx="180" cy="395" rx="150" ry="58" fill="none" stroke="#f97316" stroke-width="7"/>'
  +'<text class="pop p3" x="180" y="412" font-size="44" font-weight="900" text-anchor="middle" fill="#222">没那么玄乎</text>'
  +'<text x="180" y="490" font-size="24" font-weight="700" text-anchor="middle" fill="#2563eb">抱抱AI · 慢慢处 🤗</text></svg>'}
 ]};
