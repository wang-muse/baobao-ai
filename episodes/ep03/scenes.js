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
function wangshen(x,y,s,glasses){
 return '<g transform="translate('+x+','+y+') scale('+s+')"><g class="bob">'
 +'<circle cx="0" cy="-52" r="17" fill="#fff" stroke="#222" stroke-width="5"/>'
 +'<circle cx="0" cy="0" r="42" fill="#fff" stroke="#222" stroke-width="5"/>'
 +'<path d="M-42 -8 Q-40 -42 0 -44 Q40 -42 42 -8 Q24 -30 0 -29 Q-24 -30 -42 -8Z" fill="#9ca3af"/>'
 +(glasses?'<g fill="none" stroke="#222" stroke-width="4"><circle cx="-17" cy="2" r="14"/><circle cx="17" cy="2" r="14"/><path d="M-3 2 L3 2 M-31 0 L-42 -4 M31 0 L42 -4"/></g>':'<path d="M-26 -2 Q-17 -10 -8 -2 M8 -2 Q17 -10 26 -2" fill="none" stroke="#222" stroke-width="5" stroke-linecap="round"/>')
 +'<circle cx="-17" cy="4" r="3.5" fill="#222"/><circle cx="17" cy="4" r="3.5" fill="#222"/>'
 +'<path d="M-12 20 Q0 30 12 20" fill="none" stroke="#222" stroke-width="5" stroke-linecap="round"/>'
 +'<circle cx="-30" cy="14" r="7" fill="#fdba74" opacity=".8"/><circle cx="30" cy="14" r="7" fill="#fdba74" opacity=".8"/>'
 +'<path d="M-34 42 Q0 30 34 42 L40 78 L-40 78Z" fill="#fce7f3" stroke="#222" stroke-width="4"/>'
 +'<circle cx="-18" cy="58" r="5" fill="#f97316"/><circle cx="8" cy="66" r="5" fill="#2563eb"/><circle cx="24" cy="52" r="5" fill="#f97316"/><circle cx="-2" cy="48" r="4" fill="#ec4899"/>'
 +'</g></g>';
}
function photo(cls,style){return '<div class="photo-frame" style="'+(style||'')+'"><img src="../../assets/wangshen-photo-old.jpg" alt="老照片"><img class="new" src="../../assets/wangshen-photo-new.jpg" alt=""></div>';}
var EPISODE={
 title:'第三集 · 王婶的老照片',
 scenes:[
 {text:'王婶翻出一张老照片，年轻时候的。她说：“脸都看不清了，可惜。”',audio:'audio/scene1.mp3',
  svg:'<div style="display:flex;align-items:flex-end;gap:6px"><svg viewBox="0 0 200 260" style="width:44%">'+wangshen(100,120,1.25,1)+'</svg>'
  +'<div style="width:52%"><div class="photo-frame" style="transform:rotate(-3deg)"><img src="../../assets/wangshen-photo-old.jpg" alt="老照片"></div></div></div>'
  +'<svg viewBox="0 0 360 130" style="width:100%;height:90px">'+man(300,70,0.8,'me','worried')+'</svg>'},
 {text:'我说，我试试。把照片拍下来，发给抱抱，就说了一句话。',audio:'audio/scene2.mp3',
  svg:'<div style="width:42%;margin:0 auto;border:5px solid #222;border-radius:28px;padding:14px;background:#fff">'
  +'<div class="photo-frame"><img src="../../assets/wangshen-photo-old.jpg" alt="老照片"></div>'
  +'<div class="pop p2" style="margin-top:12px;background:#dcfce7;border:3px solid #222;border-radius:16px;padding:10px 14px;font-size:18px;font-weight:700;white-space:nowrap">📷 发过去啦</div></div>'
  +'<svg viewBox="0 0 360 130" style="width:100%;height:64px">'+man(70,70,0.75,'me','happy')+man(290,70,0.75,'ai','happy')+'</svg>'},
 {text:'帮我把这张老照片变清楚，颜色也补上。',audio:'audio/scene3.mp3',
  svg:'<div style="width:66%;margin:0 auto"><div class="photo-frame"><img src="../../assets/wangshen-photo-old.jpg" alt="老照片"></div></div>'
  +'<div style="margin:14px auto 0;width:88%;background:#dcfce7;border:3px solid #222;border-radius:16px;padding:12px 16px;font-size:19px;font-weight:800;line-height:1.4"><div class="type-line">帮我把这张老照片变清楚，颜色也补上。</div></div>'},
 {text:'王婶盯着看了半天，说：“这眉眼，是我年轻时候。”',audio:'audio/scene4.mp3',
  svg:'<div style="display:flex;align-items:flex-end;gap:6px"><svg viewBox="0 0 200 260" style="width:44%">'+wangshen(100,120,1.25,0)+'</svg>'
  +'<div style="width:52%"><div class="photo-frame" style="transform:rotate(2deg)"><img src="../../assets/wangshen-photo-old.jpg" alt="老照片"><img class="new" src="../../assets/wangshen-photo-new.jpg" alt="新照片"></div></div></div>'
  +'<svg viewBox="0 0 360 130" style="width:100%;height:90px">'+man(300,70,0.8,'me','proud')+'</svg>'},
 {text:'就两步，照片发过去，想要啥，说清楚。原照片收好，补得像不像，自己说了算。',audio:'audio/scene5.mp3',
  svg:'<svg viewBox="0 0 360 150" style="width:100%;height:56px">'+man(180,82,0.85,'ai','happy')+'</svg>'
  +'<div class="pop" style="background:#fef9c3;border:3px solid #222;border-radius:12px;padding:12px;font-size:23px;font-weight:900;transform:rotate(-2deg);margin:10px 6px">一、拍照发过去 📷</div>'
  +'<div class="pop p2" style="background:#dbeafe;border:3px solid #222;border-radius:12px;padding:12px;font-size:23px;font-weight:900;transform:rotate(2deg);margin:14px 6px">二、想要啥，说清楚 💬</div>'
  +'<div class="pop p3" style="text-align:center;font-size:20px;font-weight:700;color:#666;margin-top:14px">原照片收好，自己说了算</div>'},
 {text:'抱抱AI，慢慢处。',audio:'audio/scene6.mp3',
  svg:'<svg viewBox="0 0 360 520">'+man(145,190,1.5,'ai','happy')+wangshen(285,215,1.05,1)
  +'<g class="breathe"><ellipse class="draw d2" cx="180" cy="368" rx="150" ry="58" fill="none" stroke="#f97316" stroke-width="7"/>'
  +'<text class="pop p3" x="180" y="385" font-size="44" font-weight="900" text-anchor="middle" fill="#222">没那么玄乎</text></g>'
  +'<text x="180" y="442" font-size="24" font-weight="700" text-anchor="middle" fill="#2563eb">抱抱AI · 慢慢处</text></svg>'}
 ]};
