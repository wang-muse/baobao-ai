# BaoBao AI / 抱抱AI — 项目说明

网站：https://baobao-ai.vercel.app/ （Vercel Hobby 免费，代码在 GitHub wang-muse/baobao-ai，推送自动部署）

## 文件结构
- `index.html` — 首页（改文字改这个文件）
- `episodes/shared/player.css` / `player.js` — 白板动画播放器模板（逻辑勿改）
- `episodes/ep01/index.html` — 第一集页面（只有标题和外壳）
- `episodes/ep01/scenes.js` — 第一集内容：台词 + 每幕SVG画面 + 音频路径
- `episodes/ep01/audio/scene1.mp3` … `scene6.mp3` — 第一集逐幕配音

## 做第二集改哪里
1. 复制 `episodes/ep01` 文件夹，改名 `episodes/ep02`
2. 改 `ep02/scenes.js` 里的台词和画面（照着第一集的格式）
3. 用下面的招牌嗓子逐幕生成 `ep02/audio/scene1.mp3` 等音频
4. 改 `ep02/index.html` 的标题
5. 首页 `index.html` 白板小视频板块把第二集卡片链接到 `episodes/ep02/`
播放器不用重写：以音频时长推进画面和字幕，音频多长画面停多久。

## 招牌嗓子（配音设置，不能换）
- 工具：Muse 自带语音合成（tts），不是 edge-tts，不是浏览器语音
- 声音：Welcoming House（中文男声，温和、亲切、像邻居聊天）
- 声音ID：`avocado_v2:vd3_vd2_r82_rep5k_0654_v068_28k_g5k`
- 语言：zh；语速：92（稍慢）
- 每一幕单独生成一个 mp3，同一声音同一语气
- 第一集 2026-12-26 用此设置生成

## 角色固定设定（每集都用）
- 「我」：没有天线，头上有几根头发，代表普通人
- AI抱抱：天线 + 橙色腮红
- 表情跟台词走：发慌耷拉眉、憋住皱眉冒汗、想通亮灯泡、惊喜瞪圆眼O嘴、得意弯眼笑、结尾笑眯眯

## 素材库 assets/
生成的图片存这里重复用，不要每集重新生成。命名：东西-场景-版本。
- `assets/cat-beach-color.jpg` 海边小猫彩色版（第4幕）
- `assets/cat-beach-line.jpg` 同图黑白线稿版（笔画揭开用）
重点场景玩法：线稿版遮罩揭开（笔尖跟着跑）→ 彩色版渗出上色，时长对齐该幕音频（player.js 自动按音频时长）。

## 音频处理（治拖）
生成后：剪头尾静音 + atempo 加速 1.12 倍（不升调）+ 幕间留 0.3 秒。目标每幕 6-8 秒、整片 45-50 秒内。

## 人物设定（固定，勿改）
- “我”：没有天线，头上有几根头发，代表普通人。
- AI抱抱：天线 + 橙色腮红。
- 王婶：六十来岁，头发挽髻，戴老花镜，穿碎花上衣。台词由“我”转述，不换配音，字幕加引号。
- 图标：照真实应用图标手绘描形状颜色，不改版不凭想象；参照图在 assets/reference/，手绘版在 assets/icons/。
