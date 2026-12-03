/* 彭彭企鵝：30 款造型（每天一款）＋企鵝本體。
   門口頁（penpen-door.html）與預覽頁（penpen-outfits.html）共用。
   造型分成幾個「插槽」：back 背後（披風）、fx 背景特效、body 身體、head 頭上（跟著頭動）、
   neck 脖子（圍巾／領結）、hand 右手拿的東西（跟著翅膀動）。 */
(function () {
  var OL = 'var(--ol,#4a2b2e)';
  var p = function (d, f, w) { return '<path d="' + d + '" fill="' + f + '" stroke="' + OL + '" stroke-width="' + (w || 3.4) + '" stroke-linejoin="round" stroke-linecap="round"/>'; };
  var pn = function (d, f) { return '<path d="' + d + '" fill="' + f + '"/>'; };
  var l = function (d, c, w, extra) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + (w || 3) + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>'; };
  var e = function (cx, cy, rx, ry, f, w) { return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + f + '" stroke="' + OL + '" stroke-width="' + (w == null ? 3.4 : w) + '"/>'; };
  var c = function (cx, cy, r, f, w) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + f + '"' + (w === 0 ? '' : ' stroke="' + OL + '" stroke-width="' + (w || 2.6) + '"') + '/>'; };
  var t = function (x, y, s, txt, f, rot) { return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-family="Fredoka,\'Noto Sans TC\',sans-serif" font-size="' + s + '" font-weight="700" fill="' + (f || '#fff') + '"' + (rot ? ' transform="rotate(' + rot + ' ' + x + ' ' + y + ')"' : '') + '>' + txt + '</text>'; };
  var star = function (x, y, r, f, w) {
    var pts = [];
    for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; pts.push((x + rr * Math.cos(a)).toFixed(1) + ',' + (y + rr * Math.sin(a)).toFixed(1)); }
    return '<polygon points="' + pts.join(' ') + '" fill="' + f + '"' + (w === 0 ? '' : ' stroke="' + OL + '" stroke-width="' + (w || 2.4) + '" stroke-linejoin="round"') + '/>';
  };
  var heart = function (x, y, s, f) { return '<path transform="translate(' + x + ' ' + y + ') scale(' + s + ')" d="M0 8 C-14 -4 -10 -16 0 -9 C10 -16 14 -4 0 8Z" fill="' + f + '"/>'; };
  var scarf = function (c1, c2) {
    return p('M66 244 Q160 286 254 244 L262 270 Q160 316 58 270Z', c1, 3.5) + p('M208 282 L238 350 L205 358 L184 298Z', c2, 3.5) + e(176, 284, 19, 14, c1, 3.5);
  };
  var bow = function (col, dark) { return p('M118 262 L160 282 L118 304Z', col, 3.2) + p('M202 262 L160 282 L202 304Z', col, 3.2) + e(160, 283, 11, 11, dark, 3); };
  var pearls = function (col) { var s = ''; for (var i = 0; i < 9; i++) { s += c(86 + i * 18.5, 258 + 34 * Math.sin(Math.PI * i / 8), 6, col, 2); } return s; };
  var flowers = function () { var cols = ['#ff7aa8', '#ffd24a', '#ff8a3d', '#fff'], s = ''; for (var i = 0; i < 9; i++) { s += c(86 + i * 18.5, 258 + 34 * Math.sin(Math.PI * i / 8), 8, cols[i % 4], 2); } return s; };
  var sparkles = function (pts, col) { return pts.map(function (q) { return star(q[0], q[1], q[2], col || '#ffe27a', 0); }).join(''); };
  var cape = function (col) { return p('M72 240 L34 396 Q160 414 286 396 L248 240Z', col, 4); };
  var eyeCopy = '<g><ellipse cx="124" cy="186" rx="10" ry="13" fill="#11223f"/><circle cx="128" cy="180" r="4" fill="#fff"/><circle cx="121" cy="191" r="2" fill="#fff"/><ellipse cx="196" cy="186" rx="10" ry="13" fill="#11223f"/><circle cx="200" cy="180" r="4" fill="#fff"/><circle cx="193" cy="191" r="2" fill="#fff"/></g>';
  var CAP = '#3a6fc4', BR = '#a8703c';

  var O = [];
  O.push({ n: 'EFETL 棒球帽',
    head: p('M84 148 C80 98 122 68 166 70 C216 72 246 104 238 150 C206 140 116 140 84 148Z', CAP, 4) + l('M162 71 C150 100 150 128 158 144 M162 71 C180 100 184 128 178 144', OL, 1.8, ' stroke-dasharray="5 4" opacity=".55"') + c(164, 70, 5, CAP, 3) + p('M66 156 C106 176 214 176 254 156 C246 138 76 138 66 156Z', CAP, 4) + t(162, 130, 25, 'EFETL', '#fff4dc', -3),
    neck: scarf('#ff6a57', '#e0513f') });
  O.push({ n: '小廚師',
    head: e(112, 102, 26, 24, '#fff') + e(208, 102, 26, 24, '#fff') + e(160, 86, 34, 30, '#fff') + p('M98 152 L222 152 L216 112 L104 112Z', '#fff') + l('M128 118 V148 M160 118 V148 M192 118 V148', '#dfe3ee', 2.4),
    neck: scarf('#ffffff', '#dfe3ee'),
    body: c(160, 296, 5, '#5a7fb8', 2) + c(160, 324, 5, '#5a7fb8', 2) + c(160, 352, 5, '#5a7fb8', 2) + l('M160 262 V386', '#cfd6e6', 2),
    hand: l('M274 352 L298 312', BR, 6) + e(300, 304, 9, 13, '#c98a4b', 2.4) });
  O.push({ n: '海盜船長',
    head: p('M64 154 C74 102 118 80 160 94 C202 80 246 102 256 154 C212 132 108 132 64 154Z', '#6b4a2f', 4) + l('M84 140 Q160 126 236 140', '#ffd24a', 3.5) + c(160, 112, 10, '#fff', 2) + c(156, 111, 2, '#222', 0) + c(165, 111, 2, '#222', 0) + l('M146 124 L174 134 M174 124 L146 134', '#fff', 3) + l('M90 170 Q160 150 232 170', '#2b2b33', 3.5) + e(124, 186, 16, 18, '#2b2b33', 2.5),
    neck: scarf('#d9443a', '#a8322b'),
    body: l('M104 276 H216 M100 300 H220 M100 324 H220 M104 348 H216', '#7fa2d8', 7),
    hand: l('M278 342 q24 -2 20 -26 q-4 -8 -12 -2', '#b7bcc8', 5) });
  O.push({ n: '太空人',
    fx: sparkles([[34, 70, 10], [290, 56, 8], [26, 200, 7], [300, 190, 11], [60, 24, 6]]),
    head: '<circle cx="160" cy="176" r="112" fill="rgba(190,228,255,.26)" stroke="#e8f1ff" stroke-width="7"/>' + l('M92 116 Q106 92 134 84', '#fff', 6),
    neck: p('M66 246 Q160 290 254 246 L258 272 Q160 314 62 272Z', '#e6ebf5', 3.5) + c(160, 296, 8, '#ff6a57', 2.4),
    body: p('M120 304 H200 V348 H120Z', '#d6dce8', 3) + c(138, 326, 6, '#ff6a57', 2) + c(160, 326, 6, '#3fbf7f', 2) + c(182, 326, 6, '#ffc83d', 2),
    hand: p('M276 330 L306 322 L302 348 L274 352Z', '#fff', 3) + star(290, 338, 8, '#3a6fc4', 0) });
  O.push({ n: '魔法師',
    fx: sparkles([[40, 120, 9], [286, 90, 11], [60, 300, 7], [292, 280, 8]], '#d8b8ff'),
    head: e(160, 150, 100, 16, '#7b5ad0', 3.6) + p('M98 150 L150 26 Q160 8 172 28 L224 150 Q160 138 98 150Z', '#6a4bb8', 4) + star(152, 96, 9, '#ffd84a') + star(184, 124, 7, '#ffd84a') + star(142, 130, 5, '#ffd84a', 0),
    neck: scarf('#7b5ad0', '#5a3d9a'),
    hand: l('M276 348 L302 298', '#6b4a2f', 5) + star(304, 290, 13, '#ffd84a') });
  O.push({ n: '小醫生',
    head: l('M80 150 Q160 124 240 150', '#cfd6e6', 8) + c(160, 138, 16, '#eef3fb', 3) + c(155, 133, 4, '#fff', 0),
    neck: p('M66 246 L120 272 L160 254 L200 272 L254 246 L262 278 L200 302 L160 272 L120 302 L58 278Z', '#fff', 3.5) + l('M108 270 Q108 328 160 334 Q212 328 212 270', '#3a3f55', 5) + c(160, 338, 10, '#c0c6d4', 2.6),
    body: p('M184 332 H210 V362 H184Z', '#fff', 2.6) + l('M192 332 V342', '#d9443a', 4),
    hand: p('M276 322 H312 V368 H276Z', '#cfa06a', 3) + p('M281 330 H307 V362 H281Z', '#fff', 1.6) + l('M285 340 H303 M285 348 H303 M285 356 H298', '#8aa', 2) });
  O.push({ n: '老師',
    head: c(124, 186, 20, 'rgba(255,255,255,.22)', 4) + c(196, 186, 20, 'rgba(255,255,255,.22)', 4) + l('M143 184 Q160 176 177 184', OL, 4) + l('M104 184 L84 176 M216 184 L236 176', OL, 4),
    neck: p('M120 252 L156 270 L134 284Z', '#e8edf8', 3) + p('M200 252 L164 270 L186 284Z', '#e8edf8', 3) + p('M150 262 L170 262 L166 282 L154 282Z', '#d9443a', 3) + p('M154 282 L166 282 L176 336 L160 352 L144 336Z', '#d9443a', 3),
    hand: l('M276 350 L318 282', BR, 5) + c(319, 280, 4, '#d9443a', 0) });
  O.push({ n: '畢業生',
    head: p('M104 126 V152 Q160 168 216 152 V126 L160 144Z', '#2b3a66', 3.6) + p('M66 114 L160 78 L254 114 L160 150Z', '#34457a', 3.8) + l('M236 120 V154', '#ffd24a', 3.4) + c(236, 160, 7, '#ffd24a', 2),
    neck: scarf('#d8a92b', '#b58a14'),
    hand: p('M274 332 L314 322 L318 342 L278 352Z', '#fff3d4', 3) + l('M296 338 L298 350', '#d9443a', 4) });
  O.push({ n: '消防員',
    fx: sparkles([[40, 90, 7], [284, 110, 6]], '#8fd3ff'),
    head: p('M80 152 C78 98 118 72 160 72 C204 72 242 98 240 152Z', '#d9443a', 4) + p('M66 154 Q160 176 254 154 L248 142 Q160 162 72 142Z', '#b8302a', 3.6) + p('M144 100 H176 V124 Q160 136 144 124Z', '#ffd24a', 3) + l('M160 76 V100', '#b8302a', 4),
    neck: scarf('#ffd24a', '#e0a92b'),
    body: l('M100 332 H220', '#ffd24a', 9) + l('M104 356 H216', '#ffd24a', 9),
    hand: p('M276 330 H304 V372 H276Z', '#d9443a', 3) + l('M290 330 V318 H306', '#555a66', 4) });
  O.push({ n: '警察',
    head: p('M84 152 C82 118 100 96 160 92 C220 96 238 118 236 152Z', '#2b4a8c', 4) + p('M88 154 Q160 176 232 154 L226 140 Q160 158 94 140Z', '#1d2f5e', 3.6) + star(160, 118, 13, '#ffd24a'),
    neck: scarf('#2b4a8c', '#1d2f5e') + c(150, 306, 6, '#c0c6d4', 2),
    body: star(196, 306, 16, '#ffd24a'),
    hand: p('M280 326 H300 V372 H280Z', '#3a3f55', 3) + l('M290 326 V312', '#3a3f55', 3) });
  O.push({ n: '運動員',
    head: p('M70 142 Q160 118 250 142 L250 164 Q160 140 70 164Z', '#d9443a', 3.6),
    neck: scarf('#ffffff', '#dfe3ee') + l('M80 258 Q160 292 240 258', '#d9443a', 5),
    body: p('M104 264 Q160 296 216 264 L228 390 H92Z', '#ff8a3d', 3.4) + t(160, 344, 56, '7', '#fff'),
    hand: c(290, 354, 14, '#ffd24a', 3) + t(290, 360, 16, '1', '#b7791f') });
  O.push({ n: '足球員',
    head: p('M72 150 Q160 126 248 150 L248 166 Q160 144 72 166Z', '#fff', 3.4),
    neck: p('M96 252 Q160 288 224 252 L228 268 Q160 304 92 268Z', '#2f9e6b', 3.4),
    body: p('M100 266 Q160 298 220 266 L230 390 H90Z', '#ffd24a', 3.4) + t(160, 346, 52, '10', '#1d3f8f'),
    hand: c(296, 358, 20, '#fff', 3.4) + p('M296 348 L305 355 L301 366 L291 366 L287 355Z', '#222', 1.5) });
  O.push({ n: '滑雪',
    fx: sparkles([[40, 80, 7], [290, 70, 8], [30, 220, 6], [296, 210, 7]], '#ffffff'),
    head: p('M88 152 C86 104 120 82 160 82 C200 82 234 104 232 152Z', '#e8553d', 4) + p('M84 154 Q160 168 236 154 L232 132 Q160 144 88 132Z', '#fff', 3.4) + c(160, 78, 15, '#fff', 3.4) + e(134, 140, 22, 12, '#7ec8ff', 3) + e(186, 140, 22, 12, '#7ec8ff', 3) + l('M112 140 H88 M208 140 H232', '#3a3f55', 5),
    neck: scarf('#e8553d', '#c03b27') + l('M96 262 Q160 296 224 262', '#fff', 5),
    hand: l('M282 352 L298 290', '#8a8f9c', 4) + e(299, 286, 8, 4, 'none', 3) });
  O.push({ n: '聖誕老公公',
    fx: sparkles([[36, 70, 8], [288, 62, 9], [30, 210, 7], [298, 200, 8], [60, 330, 6]], '#ffffff'),
    head: p('M86 152 Q100 96 156 78 Q214 66 244 118 Q252 138 236 152 Q160 138 86 152Z', '#d9443a', 4) + p('M72 154 Q160 178 248 154 Q252 134 232 136 Q160 156 90 136 Q72 134 72 154Z', '#fff', 3.6) + c(246, 122, 15, '#fff', 3.4),
    neck: scarf('#2f9e6b', '#1f7a50') + l('M72 262 Q160 296 248 262', '#fff', 5),
    body: p('M100 340 Q160 360 220 340 L224 392 H96Z', '#fff', 3) ,
    hand: l('M284 354 V304 q0 -18 16 -18', '#fff', 8) + l('M284 354 V304 q0 -18 16 -18', '#d9443a', 8, ' stroke-dasharray="7 7"') });
  O.push({ n: '萬聖節南瓜',
    fx: '<g fill="#3a2a55">' + '<path d="M30 70 q10 -10 20 0 q-4 -4 -10 -2 q-6 -2 -10 2Z M290 90 q10 -10 20 0 q-4 -4 -10 -2 q-6 -2 -10 2Z"/></g>' + sparkles([[48, 150, 6], [284, 150, 6]], '#ffb347'),
    head: e(160, 108, 58, 34, '#ff8a1f', 3.8) + l('M132 78 Q120 108 134 138 M160 76 V142 M188 78 Q200 108 186 138', '#e0700f', 3) + p('M154 78 q4 -18 18 -14 L168 82Z', '#4a8a3a', 3) + p('M170 74 q20 -8 28 4 q-14 8 -28 -4Z', '#5aa84a', 2.6),
    neck: scarf('#7b3fb0', '#5a2a85'),
    hand: p('M274 336 H312 L306 368 H280Z', '#ff8a1f', 3) + l('M276 336 Q293 316 310 336', '#6b4a2f', 3.4) });
  O.push({ n: '國王',
    back: cape('#b8302a'),
    head: p('M96 152 L102 98 L130 124 L160 86 L190 124 L218 98 L224 152Z', '#ffd24a', 4) + c(160, 118, 6, '#d9443a', 2) + c(122, 132, 4.5, '#3a6fc4', 2) + c(198, 132, 4.5, '#3a6fc4', 2) + p('M96 152 H224 V138 H96Z', '#f0b429', 3),
    neck: p('M64 246 Q160 292 256 246 L264 278 Q160 322 56 278Z', '#fff', 3.6) + c(96, 268, 3.2, '#2b3a66', 0) + c(130, 286, 3.2, '#2b3a66', 0) + c(190, 290, 3.2, '#2b3a66', 0) + c(226, 270, 3.2, '#2b3a66', 0),
    hand: l('M290 368 V298', '#ffd24a', 6) + c(290, 290, 10, '#d9443a', 2.6) });
  O.push({ n: '公主',
    fx: sparkles([[40, 90, 9], [286, 100, 8], [34, 250, 6]], '#ffc2dc') + heart(290, 230, 1, '#ff8fb8'),
    head: p('M112 140 L122 112 L142 128 L160 102 L178 128 L198 112 L208 140Z', '#ffd24a', 3.6) + c(160, 114, 4.5, '#ff6a9a', 1.8) + p('M226 118 L254 102 L254 142Z', '#ff8fb8', 3) + p('M226 118 L202 100 L202 138Z', '#ff8fb8', 3) + c(228, 120, 7, '#e0568a', 2.4),
    neck: pearls('#fff'),
    body: p('M98 298 Q160 322 222 298 L244 392 H76Z', '#ff9fcb', 3.4) + star(160, 350, 10, '#fff', 0),
    hand: l('M278 350 L302 304', '#ffd24a', 5) + star(304, 296, 13, '#ff8fb8') });
  O.push({ n: '牛仔',
    head: p('M96 148 Q96 96 160 98 Q224 96 224 148Z', BR, 4) + p('M50 152 Q58 122 108 140 Q160 160 212 140 Q262 122 270 152 Q214 180 160 178 Q106 180 50 152Z', '#c98a4b', 4) + l('M100 136 Q160 152 220 136', '#6b4a2f', 6),
    neck: p('M80 248 Q160 292 240 248 L160 336Z', '#d9443a', 3.6) + c(130, 276, 3.5, '#fff', 0) + c(190, 276, 3.5, '#fff', 0) + c(160, 300, 3.5, '#fff', 0),
    body: star(196, 340, 15, '#ffd24a'),
    hand: l('M280 346 q34 -12 22 -44 q-22 -22 -44 10', '#c98a4b', 4) });
  O.push({ n: '忍者',
    head: p('M246 146 L292 128 L282 158Z', '#2b3a66', 3.4) + p('M68 138 Q160 116 252 138 L252 164 Q160 142 68 164Z', '#2b3a66', 3.8) + p('M132 130 H188 V162 H132Z', '#c0c6d4', 3.2) + l('M146 146 H174', '#7b8196', 3),
    neck: scarf('#8a8f9c', '#6b707c'),
    hand: p('M296 328 L304 340 L316 334 L308 346 L316 358 L304 352 L296 364 L288 352 L276 358 L284 346 L276 334 L288 340Z', '#c0c6d4', 2.6) });
  O.push({ n: '小水手',
    head: p('M90 150 Q92 112 160 108 Q228 112 230 150Z', '#fff', 3.8) + p('M86 152 Q160 172 234 152 L230 138 Q160 156 90 138Z', '#2b4a8c', 3.6) + star(160, 130, 6, '#fff', 0),
    neck: p('M66 246 L160 302 L254 246 L262 272 L160 334 L58 272Z', '#2b4a8c', 3.6) + l('M82 256 L160 304 L238 256', '#fff', 3.4) + p('M146 306 L174 306 L160 334Z', '#d9443a', 2.6),
    body: l('M160 330 V372 M144 340 H176 M140 366 Q160 384 180 366', '#2b4a8c', 4),
    hand: c(296, 352, 18, '#fff', 3.4) + c(296, 352, 8, 'var(--pg-body)', 2.4) + l('M296 334 V342 M296 362 V370 M278 352 H286 M306 352 H314', '#d9443a', 4) });
  O.push({ n: '海灘度假',
    fx: '<g>' + c(44, 62, 24, '#ffd24a', 3) + l('M44 22 V10 M44 102 V114 M4 62 H-8 M84 62 H96 M16 34 L8 26 M72 90 L80 98 M72 34 L80 26 M16 90 L8 98', '#ffd24a', 4) + '</g>',
    head: e(160, 144, 112, 22, '#f3d27a', 3.8) + p('M104 144 Q104 90 160 90 Q216 90 216 144Z', '#f6dc8e', 3.8) + l('M106 130 Q160 142 214 130', '#d9443a', 7) + c(206, 124, 9, '#ff7aa8', 2.4) + p('M104 172 H148 V196 Q126 206 104 196Z', '#2b2b33', 2.6) + p('M172 172 H216 V196 Q194 206 172 196Z', '#2b2b33', 2.6) + l('M148 176 Q160 170 172 176', '#2b2b33', 3.4),
    neck: flowers(),
    hand: p('M276 328 H302 L298 366 H280Z', '#ffd24a', 3) + l('M292 328 L302 306 L312 306', '#d9443a', 3.4) });
  O.push({ n: '雨天小黃',
    fx: l('M30 60 l-6 16 M70 30 l-6 16 M260 40 l-6 16 M296 90 l-6 16 M40 200 l-6 16 M290 230 l-6 16', '#6aa8e8', 3.4),
    head: p('M70 192 C64 110 108 82 160 82 C212 82 256 110 250 192 L228 202 C228 136 200 108 160 108 C120 108 92 136 92 202Z', '#ffd24a', 4),
    neck: p('M66 246 Q160 290 254 246 L260 274 Q160 316 60 274Z', '#f4c430', 3.6) + c(160, 300, 4.5, '#fff', 0) + c(160, 322, 4.5, '#fff', 0),
    hand: l('M300 360 V300', '#6b4a2f', 4) + p('M262 300 Q300 250 338 300 Q319 291 300 300 Q281 291 262 300Z', '#4aa3e8', 3.4) });
  O.push({ n: '賽車手',
    fx: l('M20 120 H60 M10 150 H50 M262 130 H304 M270 160 H312', '#ffffff', 4, ' opacity=".7"'),
    head: p('M76 152 C72 96 118 70 160 70 C204 70 248 96 244 152Z', '#e8553d', 4) + pn('M150 72 H170 V150 H150Z', '#fff') + p('M88 138 Q160 118 232 138 L230 162 Q160 142 90 162Z', '#2b3a66', 3.6) + l('M104 140 Q130 130 150 132', '#9ec9ff', 4),
    neck: scarf('#ffffff', '#dfe3ee'),
    body: pn('M146 250 H156 V390 H146Z', '#e8553d') + pn('M164 250 H174 V390 H164Z', '#e8553d') + c(160, 330, 22, '#fff', 3) + t(160, 340, 26, '1', '#e8553d'),
    hand: l('M284 372 V308', '#6b4a2f', 4) + p('M284 308 H318 V334 H284Z', '#fff', 2.6) + pn('M284 308 H296 V321 H284Z M307 308 H318 V321 H307Z M296 321 H307 V334 H296Z', '#222') });
  O.push({ n: '音樂家',
    fx: t(36, 90, 34, '♪', '#7b5ad0') + t(288, 70, 40, '♫', '#e8553d') + t(40, 220, 30, '♫', '#3fbf7f') + t(292, 210, 32, '♪', '#d8a92b'),
    head: l('M76 172 Q160 58 244 172', '#2b3a66', 9) + e(74, 180, 16, 22, '#ff6a57', 3.4) + e(246, 180, 16, 22, '#ff6a57', 3.4),
    neck: scarf('#7b5ad0', '#5a3d9a'),
    hand: l('M280 352 L298 318', '#3a3f55', 6) + c(300, 310, 11, '#c0c6d4', 3) });
  O.push({ n: '小畫家',
    fx: c(40, 90, 8, '#e8553d', 0) + c(280, 70, 7, '#3a6fc4', 0) + c(50, 230, 6, '#ffd24a', 0) + c(292, 230, 8, '#3fbf7f', 0),
    head: p('M84 150 C80 108 120 88 164 90 C214 92 240 112 232 150 C196 142 120 144 84 150Z', '#d9443a', 4) + c(166, 86, 6, '#d9443a', 3),
    neck: scarf('#ffffff', '#dfe3ee') + c(120, 268, 5, '#e8553d', 0) + c(150, 276, 5, '#3a6fc4', 0) + c(210, 268, 5, '#ffd24a', 0),
    body: c(130, 330, 12, '#3a6fc4', 0) + c(190, 350, 10, '#ffd24a', 0) + c(160, 372, 8, '#e8553d', 0),
    hand: e(298, 336, 24, 17, '#e8c590', 3) + c(286, 332, 4.5, '#e8553d', 0) + c(298, 326, 4.5, '#3a6fc4', 0) + c(310, 334, 4.5, '#3fbf7f', 0) + l('M270 358 L304 304', BR, 4) });
  O.push({ n: '科學家',
    head: l('M82 136 Q160 118 238 136', '#3a3f55', 7) + c(130, 132, 17, '#7ec8ff', 3.4) + c(190, 132, 17, '#7ec8ff', 3.4) + l('M122 126 Q128 122 134 124', '#fff', 3, ' opacity=".8"'),
    neck: p('M64 246 L124 264 L160 302 L196 264 L256 246 L262 274 L196 306 L160 342 L124 306 L58 274Z', '#fff', 3.5),
    body: p('M184 336 H210 V366 H184Z', '#fff', 2.6) + l('M192 336 V326 M200 336 V328', '#3a6fc4', 3),
    hand: p('M284 322 H296 V338 L310 368 Q312 376 302 376 H278 Q268 376 270 368 L284 338Z', '#bfe8ff', 3) + pn('M276 358 H304 L308 368 Q309 372 303 372 H279 Q273 372 274 368Z', '#5fd38f') });
  O.push({ n: '超級英雄',
    back: cape('#d9443a'),
    head: p('M92 168 Q160 150 228 168 L230 204 Q196 190 160 202 Q124 190 90 204Z', '#d9443a', 3.4) + eyeCopy,
    neck: c(116, 262, 7, '#ffd24a', 2.6) + c(204, 262, 7, '#ffd24a', 2.6) + l('M116 266 Q160 296 204 266', '#ffd24a', 4),
    body: p('M126 280 H194 V316 Q160 346 126 316Z', '#ffd24a', 3.4) + star(160, 308, 12, '#3a6fc4', 0),
    fx: sparkles([[36, 120, 8], [292, 100, 9], [30, 260, 6]], '#fff0a0') });
  O.push({ n: '小農夫',
    head: e(160, 146, 108, 20, '#e9cb7a', 3.8) + p('M108 146 Q108 92 160 92 Q212 92 212 146Z', '#f0d88c', 3.8) + l('M110 132 Q160 144 210 132', '#4a8a3a', 7),
    neck: scarf('#3a6fc4', '#2a549a') + c(120, 268, 3.5, '#fff', 0) + c(150, 278, 3.5, '#fff', 0),
    body: p('M116 300 H204 V350 Q160 360 116 350Z', '#6fa0e8', 3.2) + l('M124 300 L112 262 M196 300 L208 262', '#6fa0e8', 9) + c(124, 306, 4, '#ffd24a', 0) + c(196, 306, 4, '#ffd24a', 0),
    hand: p('M280 328 L304 372 L292 374Z', '#ff8a1f', 3) + p('M280 328 q-6 -14 -14 -12 M280 328 q0 -16 -2 -22 M280 328 q8 -12 16 -10', '#4a8a3a', 3) });
  O.push({ n: '兔兔耳朵',
    fx: heart(36, 90, 1.4, '#ffb3cf') + heart(288, 80, 1.2, '#ffb3cf') + heart(300, 230, 1, '#ffb3cf'),
    head: p('M116 118 C98 40 124 14 138 38 C148 60 142 96 138 118Z', '#fff', 3.6) + p('M204 118 C222 40 196 14 182 38 C172 60 178 96 182 118Z', '#fff', 3.6) + pn('M122 104 C114 56 128 36 134 48 C138 62 136 88 134 104Z', '#ffb3cf') + pn('M198 104 C206 56 192 36 186 48 C182 62 184 88 186 104Z', '#ffb3cf'),
    neck: bow('#ff8fb8', '#e0568a'),
    hand: heart(296, 340, 2.6, '#ff6a9a') });
  O.push({ n: '生日派對',
    fx: '<g>' + pn('M30 80 l8 4 l-4 8z', '#e8553d') + pn('M60 40 l8 4 l-4 8z', '#3fbf7f') + pn('M270 50 l8 4 l-4 8z', '#ffd24a') + pn('M296 110 l8 4 l-4 8z', '#7b5ad0') + c(40, 180, 4, '#ff8fb8', 0) + c(292, 190, 4, '#3a6fc4', 0) + pn('M20 260 l8 4 l-4 8z', '#ffd24a') + pn('M300 270 l8 4 l-4 8z', '#e8553d') + '</g>',
    head: p('M116 152 L160 38 L204 152Z', '#e8553d', 4) + l('M130 118 L190 130 M122 140 L198 152 M142 88 L178 96', '#ffd24a', 5) + c(160, 36, 10, '#ffd24a', 2.6),
    neck: bow('#ff8fb8', '#e0568a'),
    hand: l('M292 352 Q282 330 292 306', '#8a8f9c', 2.6) + e(292, 286, 18, 22, '#ffd24a', 3) + pn('M288 306 L296 306 L292 312Z', '#e0a92b') });

  var P = {
    list: O.map(function (o) { return o.n; }),
    count: O.length,
    // 今天是第幾款：從 2026-01-01 起每天換一款，30 天一輪
    dayIndex: function (d) {
      d = d || new Date();
      var a = new Date(d.getFullYear(), d.getMonth(), d.getDate()), b = new Date(2026, 0, 1);
      return (((Math.round((a - b) / 86400000)) % O.length) + O.length) % O.length;
    },
    // 2026-12-03 起：每天一張 Gemini 畫的彭彭（penpen-img/01.webp～30.webp，去背 720×960，浮冰在圖裡）。
    // 群組名稱（walker/air/head/fl/fr/wwl/wwr/shadow）照舊，門口頁的動作程式不用改；圖片沒有分開的翅膀和腳，那幾組是空的。
    img: function (i) { var k = ((i % O.length) + O.length) % O.length + 1; return 'penpen-img/' + (k < 10 ? '0' : '') + k + '.webp'; },
    build: function (i) {
      return '<g class="walker">' +
        '<ellipse class="shadow" cx="160" cy="414" rx="118" ry="9" fill="rgba(18,48,90,.14)"/>' +
        '<g class="air"><g class="bob"><g class="tilt"><g class="head pichead">' +
        '<g class="pic"><image href="' + P.img(i) + '" x="2.5" y="0" width="315" height="420" preserveAspectRatio="xMidYMax meet"/></g>' +
        '</g>' +
        '<g class="fl"></g><g class="fr"></g><g class="wwl"></g><g class="wwr"></g>' +
        '<g class="dots" fill="var(--ink)"><circle cx="262" cy="70" r="6"/><circle cx="282" cy="50" r="8"/><circle cx="304" cy="26" r="10"/></g>' +
        '</g></g>' +
        '<g class="rings"><circle cx="160" cy="180" r="110"/><circle cx="160" cy="180" r="110"/><circle cx="160" cy="180" r="110"/></g>' +
        '</g></g>';
    },
    // 舊的向量企鵝（圖片載不到時的備案）
    buildSvg: function (i) {
      var o = O[((i % O.length) + O.length) % O.length];
      return '<g class="walker">' +
        '<ellipse class="shadow" cx="160" cy="398" rx="108" ry="11" fill="rgba(18,48,90,.16)"/>' + (o.fx || '') +
        '<g class="air"><g class="bob"><g class="tilt">' + (o.back || '') +
        '<g class="foot fl"><path d="M86 392 C84 404 96 410 108 407 C112 412 126 412 130 406 C142 406 150 398 146 390 C140 382 96 382 86 392Z" fill="var(--beak)" stroke="' + OL + '" stroke-width="3.5" stroke-linejoin="round"/><path d="M106 398 v8 M122 399 v8" stroke="' + OL + '" stroke-width="2.6" stroke-linecap="round"/></g>' +
        '<g class="foot fr"><path d="M234 392 C236 404 224 410 212 407 C208 412 194 412 190 406 C178 406 170 398 174 390 C180 382 224 382 234 392Z" fill="var(--beak)" stroke="' + OL + '" stroke-width="3.5" stroke-linejoin="round"/><path d="M214 398 v8 M198 399 v8" stroke="' + OL + '" stroke-width="2.6" stroke-linecap="round"/></g>' +
        '<g class="ww wwl"><g class="wing wl"><path d="M62 215 C14 250 10 320 40 336 C70 322 86 270 92 232Z" fill="var(--pg-wing)" stroke="' + OL + '" stroke-width="4" stroke-linejoin="round"/></g></g>' +
        '<g class="ww wwr"><g class="wing wr"><path d="M258 215 C306 250 310 320 280 336 C250 322 234 270 228 232Z" fill="var(--pg-wing)" stroke="' + OL + '" stroke-width="4" stroke-linejoin="round"/></g>' + (o.hand || '') + '</g>' +
        '<path d="M160 150 C84 150 46 232 50 304 C54 366 104 396 160 396 C216 396 266 366 270 304 C274 232 236 150 160 150Z" fill="var(--pg-body)" stroke="' + OL + '" stroke-width="4.5" stroke-linejoin="round"/>' +
        '<path d="M160 246 C112 246 92 296 98 338 C103 374 130 390 160 390 C190 390 217 374 222 338 C228 296 208 246 160 246Z" fill="#fff"/>' + (o.body || '') +
        '<g class="head">' +
        '<path d="M160 92 C98 92 66 134 66 180 C66 232 108 258 160 258 C212 258 254 232 254 180 C254 134 222 92 160 92Z" fill="var(--pg-body)" stroke="' + OL + '" stroke-width="4.5" stroke-linejoin="round"/>' +
        '<path d="M160 156 C136 128 86 140 86 188 C86 226 120 246 160 246 C200 246 234 226 234 188 C234 140 184 128 160 156Z" fill="#fff"/>' +
        '<circle cx="100" cy="206" r="12" fill="#ff9fb0" opacity=".6"/><circle cx="220" cy="206" r="12" fill="#ff9fb0" opacity=".6"/>' +
        '<g class="eyes"><g class="eye"><ellipse cx="124" cy="186" rx="10" ry="13" fill="#11223f"/><circle cx="128" cy="180" r="4" fill="#fff"/><circle cx="121" cy="191" r="2" fill="#fff"/></g>' +
        '<g class="eye"><ellipse cx="196" cy="186" rx="10" ry="13" fill="#11223f"/><circle cx="200" cy="180" r="4" fill="#fff"/><circle cx="193" cy="191" r="2" fill="#fff"/></g></g>' +
        '<g class="jaw"><path d="M143 207 Q160 236 177 207 Q160 213 143 207Z" fill="#ff7b72" stroke="' + OL + '" stroke-width="2.6" stroke-linejoin="round"/></g>' +
        '<path d="M136 200 Q160 184 184 200 Q160 218 136 200Z" fill="var(--beak)" stroke="' + OL + '" stroke-width="3" stroke-linejoin="round"/>' +
        (o.head || '') + '</g>' + (o.neck || '') +
        '<g class="dots" fill="var(--ink)"><circle cx="236" cy="104" r="6"/><circle cx="258" cy="86" r="8"/><circle cx="284" cy="64" r="10"/></g>' +
        '</g></g>' +
        '<g class="rings"><circle cx="160" cy="180" r="110"/><circle cx="160" cy="180" r="110"/><circle cx="160" cy="180" r="110"/></g>' +
        '</g></g>';
    }
  };
  window.PenpenOutfits = P;
})();
