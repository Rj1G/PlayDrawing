// Learning categories (part B): natural things, freedom fighters, military
import { C, E, R, P, S, arc, star, ring, thick, tri, crescent, hatch, COL, k, face, person, pill, LT } from './shapeKit';

const sky = (c = COL.sky) => k(c, R(0, 0, 400, 360));
const ground = (y, c = COL.lg) => k(c, R(0, y, 400, 360 - y));
const cloud = (x, y, s = 1) => k(COL.wh, C(x, y, 22 * s), C(x + 24 * s, y - 10 * s, 28 * s), C(x + 54 * s, y, 22 * s), E(x + 27 * s, y + 8 * s, 50 * s, 14 * s));
const pine = (x, y, s = 1) => [...k(COL.br, R(x - 5 * s, y, 10 * s, 24 * s)), ...k(COL.dg, tri(x, y - 18 * s, 50 * s, 40 * s), tri(x, y - 44 * s, 38 * s, 34 * s))];

// ---------------- NATURAL THINGS ----------------
export const natural = [
  LT('sun', 'The Sun', 'सूरज', 'The Sun gives us light and heat. Plants need sunlight to grow.',
    [...sky(), ...k(COL.gd, ...Array.from({ length: 12 }, (_, i) => { const a = (i * 30 * Math.PI) / 180; const bx = 200 + 85 * Math.cos(a), by = 175 + 85 * Math.sin(a), tx = 200 + 150 * Math.cos(a), ty = 175 + 150 * Math.sin(a); const nx = -Math.sin(a) * 18, ny = Math.cos(a) * 18; return P(bx + nx, by + ny, tx, ty, bx - nx, by - ny); })), ...k('#FFC107', C(200, 175, 88)), ...k('#FFD54F', C(200, 175, 62))]),
  LT('moonnight', 'The Moon', 'चाँद', 'The Moon shines at night. It goes around the Earth.',
    [...sky('#1A237E'), ...k('#FFF9C4', P(crescent(190, 170, 115, 245, 150, 98))), ...k(COL.gd, P(star(300, 90, 22, 9)), P(star(330, 200, 16, 7)), P(star(70, 70, 16, 7)), P(star(80, 280, 14, 6)), P(star(310, 290, 18, 8))), ...k('#0D1B5E', P(0, 360, 0, 300, 100, 280, 220, 310, 320, 285, 400, 300, 400, 360))]),
  LT('rainbow7', 'Rainbow', 'इंद्रधनुष', 'A rainbow has 7 colours: Violet, Indigo, Blue, Green, Yellow, Orange, Red (VIBGYOR).',
    [...sky(), ...[['#E53935', 172], ['#FB8C00', 150], ['#FDD835', 128], ['#43A047', 106], ['#1E88E5', 84], ['#3F51B5', 62], ['#8E24AA', 40]].flatMap(([c, r]) => k(c, P(arc(200, 300, r, 180, 360)))), ...k(COL.sky, P(arc(200, 300, 20, 180, 360))), ...cloud(40, 300, 1.2), ...cloud(250, 300, 1.2)]),
  LT('river', 'River', 'नदी', 'Rivers carry fresh water from the mountains to the sea.',
    [...sky(), ...k(COL.gd, C(320, 60, 28)), ...k('#9E9E9E', P(0, 200, 90, 90, 190, 200), P(130, 200, 260, 70, 400, 200)), ...k(COL.lg, R(0, 200, 400, 160)), ...k(COL.lb, P(thick([200, 205, 190, 250, 230, 290, 170, 330, 200, 360], 70))), ...pine(60, 290, 1.1), ...pine(340, 280, 1.1), ...pine(330, 340, 0.9)]),
  LT('mountainsnow', 'Mountain', 'पहाड़', 'Mountains are very high. Snow stays on their tops.',
    [...sky(), ...k(COL.gd, C(330, 65, 30)), ...cloud(40, 70), ...k('#78909C', P(10, 330, 140, 100, 270, 330)), ...k('#607D8B', P(150, 330, 280, 140, 395, 330)), ...k(COL.wh, P(140, 100, 112, 150, 130, 142, 146, 160, 164, 140, 170, 150), P(280, 140, 258, 175, 272, 168, 286, 182, 300, 166, 306, 172)), ...ground(310, COL.lg), ...pine(60, 330, 1), ...pine(340, 335, 0.9)]),
  LT('waterfall2', 'Waterfall', 'झरना', 'A waterfall is water falling from a high place.',
    [...sky(), ...k('#8D6E63', P(0, 360, 0, 90, 150, 90, 150, 360)), ...k('#8D6E63', P(250, 360, 250, 90, 400, 90, 400, 360)), ...k(COL.lb, P(150, 90, 250, 90, 250, 290, 150, 290)), ...k(COL.wh, R(170, 100, 12, 170, 6), R(205, 110, 12, 160, 6), R(232, 100, 10, 170, 5)), ...k(COL.bl, E(200, 320, 120, 38)), ...k(COL.wh, C(150, 295, 18), C(200, 300, 22), C(252, 295, 18)), ...k(COL.dg, C(40, 80, 34), C(360, 80, 34))]),
  LT('desert', 'Desert', 'रेगिस्तान', 'A desert is a dry place with a lot of sand and very little rain.',
    [...sky('#FFE0B2'), ...k(COL.gd, C(310, 80, 40)), ...k(COL.sa, P(0, 360, 0, 230, ...arc(100, 230, 100, 180, 360, 10), 200, 360)), ...k('#D9B26B', P(150, 360, 150, 260, ...arc(280, 260, 130, 180, 360, 10), 410, 360)), ...k(COL.gr, R(300, 200, 22, 90, 10), R(272, 220, 14, 40, 7), R(272, 252, 40, 12, 6), R(325, 235, 14, 36, 7), R(300, 262, 40, 10, 5))]),
  LT('forest', 'Forest', 'जंगल', 'A forest has many tall trees. Many animals live there.',
    [...sky(), ...k(COL.gd, C(60, 60, 28)), ...ground(300, COL.lg), ...[[70, 250, 1.4], [150, 260, 1.2], [250, 255, 1.3], [330, 250, 1.4]].flatMap(([x, y, s]) => [...k(COL.br, R(x - 8 * s, y, 16 * s, 70 * s / 1.2)), ...k(COL.gr, C(x, y - 5, 42 * s), C(x - 24 * s, y + 10, 30 * s), C(x + 24 * s, y + 10, 30 * s))]), ...k(COL.rd, C(110, 330, 10), C(300, 335, 10))]),
  LT('beach', 'Ocean Beach', 'समुद्र', 'The ocean is a huge body of salty water. Waves come to the beach.',
    [...sky(), ...k(COL.gd, C(80, 70, 32)), ...k(COL.bl, R(0, 160, 400, 90)), ...k(COL.lb, R(0, 190, 400, 40)), ...k(COL.wh, ...[40, 140, 240, 340].map((x) => E(x, 250, 50, 10))), ...k(COL.sa, P(0, 360, 0, 250, 400, 240, 400, 360)), ...k(COL.br, P(thick([320, 330, 310, 260, 330, 190], 16))), ...k(COL.gr, ...[-60, -20, 20, 60].map((a) => E(330 + 40 * Math.sin((a * Math.PI) / 180), 190 - 5, 42, 12, a - 20))), ...k(COL.pk, E(120, 320, 28, 20))]),
  LT('storm', 'Thunderstorm', 'तूफ़ान', 'In a thunderstorm there is lightning, thunder and heavy rain.',
    [...sky('#455A64'), ...k('#78909C', C(110, 110, 55), C(200, 85, 70), C(290, 115, 58), R(70, 110, 270, 56, 28)), ...k(COL.yl, P(210, 150, 160, 240, 195, 240, 170, 335, 255, 215, 215, 215, 245, 150)), ...k(COL.lb, ...[[70, 230], [110, 280], [280, 240], [320, 290], [60, 330], [350, 220]].map(([x, y]) => E(x, y, 9, 18, 20)))]),
];

// ---------------- FREEDOM FIGHTERS ----------------
const cream = () => sky(COL.cr);
const cap = (cx, cy, r, c, brim) => [...k(c, P(...arc(cx, cy, r, 180, 360, 8))), ...(brim ? k(c, R(cx - r * 1.1, cy - 4, r * 2.2, 14, 7)) : [])];
export const freedom = [
  LT('gandhi', 'Mahatma Gandhi', 'महात्मा गांधी', 'Gandhiji led India to freedom with truth and non-violence. We also call him Bapu.',
    [...cream(), ...k(COL.br, C(320, 290, 46)), ...k(COL.cr, C(320, 290, 34)), ...k(COL.br, C(320, 290, 8)), ...k(COL.br, P(thick([60, 340, 80, 200], 8))), ...person(190, 150, 88, { bald: true, glasses: true, shirt: COL.wh, mustache: false }), ...k(COL.sk, E(105, 150, 14, 24), E(275, 150, 14, 24)), ...k('#EEEEEE', P(thick([130, 260, 190, 330, 250, 260], 14)))], 'M320 258 L320 322 M288 290 L352 290 M297 267 L343 313 M343 267 L297 313'),
  LT('netaji', 'Subhas Chandra Bose', 'सुभाष चंद्र बोस', 'Netaji formed the Azad Hind Fauj and gave the slogan Jai Hind.',
    [...cream(), ...person(200, 160, 88, { hair: '#212121', glasses: true, shirt: COL.kh }), ...cap(200, 105, 82, COL.kh, true), ...k(COL.gd, C(200, 72, 9)), ...k(COL.dg, R(125, 262, 150, 14, 6))]),
  LT('bhagatsingh', 'Bhagat Singh', 'भगत सिंह', 'Bhagat Singh was a brave young freedom fighter who gave his life for India.',
    [...cream(), ...person(200, 165, 88, { mustache: true, shirt: '#455A64' }), ...cap(200, 108, 75, '#6D4C41', true), ...k(COL.rd, R(190, 262, 20, 60, 8))]),
  LT('lakshmibai', 'Rani Lakshmibai', 'रानी लक्ष्मीबाई', 'The brave Rani of Jhansi fought the British in 1857, riding her horse.',
    [...cream(), ...k(COL.sv, P(thick([320, 340, 330, 250, 300, 190], 12))), ...k(COL.gd, R(300, 240, 52, 12, 6, -12)), ...person(190, 165, 86, { shirt: COL.saf, bindi: true }), ...k(COL.rd, E(190, 108, 96, 50), P(105, 120, 90, 180, 130, 130)), ...k(COL.gd, C(190, 70, 9))]),
  LT('nehru', 'Jawaharlal Nehru', 'जवाहरलाल नेहरू', 'India\'s first Prime Minister. Children lovingly called him Chacha Nehru.',
    [...cream(), ...person(200, 165, 88, { hair: '#9E9E9E', shirt: COL.wh }), ...k(COL.wh, P(130, 120, 170, 80, 230, 80, 270, 120, 200, 112)), ...k(COL.rd, C(250, 285, 14)), ...k(COL.dg, P(238, 296, 232, 322, 250, 300))]),
  LT('patel', 'Sardar Patel', 'सरदार पटेल', 'Sardar Patel is called the Iron Man of India. He joined many states into one India.',
    [...cream(), ...person(200, 165, 88, { bald: true, shirt: COL.wh, glasses: false }), ...k('#EEEEEE', E(125, 165, 14, 30), E(275, 165, 14, 30)), ...k('#9E9E9E', P(thick([120, 270, 200, 340, 280, 270], 20)))]),
  LT('azad', 'Chandra Shekhar Azad', 'चंद्रशेखर आज़ाद', 'Azad promised to always stay free. He was a fearless freedom fighter.',
    [...cream(), ...person(200, 165, 88, { mustache: true, shirt: COL.saf }), ...k(COL.bk, E(130, 205, 16, 8, -30), E(270, 205, 16, 8, 30)), ...k(COL.wh, P(thick([120, 262, 200, 330, 280, 262], 12)))]),
  LT('tilak', 'Bal Gangadhar Tilak', 'बाल गंगाधर तिलक', 'Tilak said: Swaraj is my birthright and I shall have it.',
    [...cream(), ...person(200, 170, 85, { mustache: '#EEEEEE', glasses: true, shirt: COL.wh }), ...k(COL.rd, E(200, 98, 100, 52), P(100, 120, 90, 80, 150, 70)), ...k(COL.gd, R(190, 55, 20, 12, 6))]),
  LT('sarojini', 'Sarojini Naidu', 'सरोजिनी नायडू', 'Sarojini Naidu was a poet and freedom fighter, called the Nightingale of India.',
    [...cream(), ...person(200, 165, 85, { long: true, bindi: true, shirt: COL.ing, bun: false }), ...k(COL.pk, ...ring(280, 100, 5, 14, 12, 8), C(280, 100, 8)), ...k(COL.gd, R(125, 262, 150, 10, 5))]),
  LT('tiranga', 'Tiranga Flag', 'तिरंगा', 'Our flag has saffron, white and green stripes. The blue wheel is the Ashoka Chakra with 24 spokes.',
    [...sky(), ...k(COL.br, R(70, 40, 14, 320, 6)), ...k(COL.gd, C(77, 36, 14)), ...k(COL.saf, R(84, 60, 250, 70)), ...k(COL.wh, R(84, 130, 250, 70)), ...k(COL.ing, R(84, 200, 250, 70)), ...k(COL.nv, C(209, 165, 30)), ...k(COL.wh, C(209, 165, 22)), ...k(COL.nv, C(209, 165, 5))],
    Array.from({ length: 24 }, (_, i) => { const a = (i * 15 * Math.PI) / 180; return `M${(209 + 6 * Math.cos(a)).toFixed(1)} ${(165 + 6 * Math.sin(a)).toFixed(1)}L${(209 + 28 * Math.cos(a)).toFixed(1)} ${(165 + 28 * Math.sin(a)).toFixed(1)}`; }).join('')),
];

// ---------------- MILITARY ----------------
const sea = (y = 270) => k(COL.bl, R(0, y, 400, 360 - y));
const waves = (y) => `M0 ${y} Q25 ${y - 12} 50 ${y} T100 ${y} T150 ${y} T200 ${y} T250 ${y} T300 ${y} T350 ${y} T400 ${y}`;
export const military = [
  LT('vikrant', 'INS Vikrant', 'आईएनएस विक्रांत', 'INS Vikrant is India\'s own aircraft carrier. It is like a floating airport for jets.',
    [...sky(), ...sea(255), ...k('#78909C', P(25, 215, 375, 215, 340, 285, 70, 285)), ...k('#546E7A', R(35, 200, 330, 16, 3)), ...k('#B0BEC5', R(250, 140, 56, 62, 4), R(270, 100, 16, 42)), ...k('#546E7A', R(255, 125, 6, 18)), ...k(COL.sv, P(80, 195, 120, 195, 100, 175), P(150, 195, 190, 195, 170, 175)), ...k(COL.rd, R(293, 78, 4, 26)), ...k(COL.saf, R(297, 78, 18, 7)), ...k(COL.wh, R(297, 85, 18, 7)), ...k(COL.ing, R(297, 92, 18, 7))], waves(298)),
  LT('kolkata', 'INS Kolkata', 'आईएनएस कोलकाता', 'INS Kolkata is a big warship called a destroyer. It guards India\'s seas.',
    [...sky(), ...sea(260), ...k('#78909C', P(30, 215, 370, 215, 330, 285, 70, 285)), ...k('#B0BEC5', R(140, 150, 130, 66, 6), R(180, 115, 50, 40, 4)), ...k('#546E7A', R(203, 60, 6, 58)), ...k(COL.gy, E(206, 62, 32, 8)), ...k('#546E7A', C(90, 205, 16), R(85, 185, 36, 7, 3, -10), R(290, 190, 40, 24, 4)), ...k(COL.sv, ...[150, 175, 200, 225].map((x) => R(x, 185, 14, 22, 3)))], waves(298)),
  LT('kalvari', 'INS Kalvari', 'आईएनएस कलवरी', 'INS Kalvari is a submarine. It can travel hidden under the water.',
    [...sky('#4FC3F7'), ...k('#0277BD', R(0, 170, 400, 190)), ...k('#455A64', P(thick([320, 255, 375, 235], 6)), E(190, 255, 160, 52)), ...k('#546E7A', R(160, 170, 70, 70, 10), R(205, 120, 10, 56), R(205, 118, 36, 8, 3)), ...k(COL.lb, C(120, 255, 12), C(160, 258, 12)), ...k('#78909C', P(342, 255, 385, 215, 385, 295)), ...k(COL.wh, C(60, 310, 9), C(90, 330, 6), C(330, 330, 8))], waves(170)),
  LT('tejas', 'Tejas', 'तेजस', 'Tejas is a fighter jet designed and built in India.',
    [...sky(), ...k(COL.sv, P(...[200, 330]), P(200, 120, 345, 300, 200, 270, 55, 300)), ...k('#B0BEC5', P(200, 270, 160, 345, 200, 335, 240, 345), P(200, 260, 215, 180, 185, 180)), ...k(COL.sv, E(200, 210, 24, 110)), ...k(COL.lb, E(200, 150, 12, 36)), ...k(COL.saf, C(110, 270, 11)), ...k(COL.wh, C(110, 270, 7)), ...k(COL.ing, C(110, 270, 3)), ...k(COL.saf, C(290, 270, 11)), ...k(COL.wh, C(290, 270, 7)), ...k(COL.ing, C(290, 270, 3))].filter((s) => s.t !== 'p' || s.pts.length > 4)),
  LT('arjun', 'Arjun Tank', 'अर्जुन टैंक', 'Arjun is India\'s main battle tank. It moves on strong metal tracks.',
    [...sky(), ...ground(290, COL.sa), ...k('#37474F', R(45, 250, 310, 60, 28)), ...k('#546E7A', ...[85, 135, 185, 235, 285, 325].map((x) => C(x, 282, 20))), ...k(COL.ol, R(70, 190, 260, 70, 12), E(205, 175, 90, 36), R(190, 150, 20, 14, 4)), ...k('#556B2F', R(230, 160, 160, 14, 7)), ...k(COL.ol, R(228, 150, 40, 12, 4))]),
  LT('dhruv', 'Dhruv', 'ध्रुव', 'Dhruv is a helicopter built in India. It can fly in the mountains.',
    [...sky(), ...k('#556B2F', P(280, 200, 372, 185, 372, 215, 280, 228), E(190, 215, 105, 58), E(150, 205, 50, 36)), ...k(COL.lb, E(135, 205, 36, 28)), ...k('#37474F', R(60, 105, 270, 10, 5), R(188, 110, 12, 40, 4), R(80, 290, 220, 9, 4), R(120, 262, 8, 30, 3), R(250, 262, 8, 30, 3)), ...k(COL.saf, C(200, 220, 11)), ...k(COL.wh, C(200, 220, 7)), ...k(COL.ing, C(200, 220, 3)), ...k(COL.sv, C(366, 200, 20))]),
  LT('jeep', 'Army Jeep', 'आर्मी जीप', 'An army jeep can drive on rough roads and carry soldiers.',
    [...sky(), ...ground(280, COL.sa), ...k(COL.ol, R(60, 190, 280, 85, 14), P(110, 195, 130, 130, 230, 130, 250, 195)), ...k(COL.lb, P(138, 190, 150, 142, 190, 142, 190, 190), P(205, 190, 205, 142, 225, 142, 240, 190)), ...k('#556B2F', R(330, 215, 22, 28, 5)), ...k(COL.yl, C(345, 232, 9)), ...k('#212121', C(115, 280, 38), C(285, 280, 38)), ...k(COL.sv, C(115, 280, 16), C(285, 280, 16))]),
  LT('jawan', 'Jawan', 'जवान', 'A jawan is a soldier who protects our country\'s borders day and night.',
    [...sky(), ...person(190, 170, 80, { shirt: COL.ol, hair: '#212121', mustache: true }), ...k(COL.ol, P(...arc(190, 118, 85, 180, 360, 8)), R(100, 114, 180, 14, 7)), ...k(COL.sk, E(290, 190, 16, 55, 30)), ...k(COL.br, R(320, 90, 8, 260, 3)), ...k(COL.saf, R(328, 100, 52, 22)), ...k(COL.wh, R(328, 122, 52, 22)), ...k(COL.ing, R(328, 144, 52, 22)), ...k(COL.nv, C(354, 133, 7))]),
  LT('paratrooper', 'Paratrooper', 'पैराट्रूपर', 'Paratroopers jump out of planes and float down with parachutes.',
    [...sky(), ...k(COL.saf, P(...arc(200, 150, 140, 180, 270, 8), 200, 150)), ...k(COL.wh, P(200, 150, ...arc(200, 150, 140, 270, 330, 8))), ...k(COL.ing, P(200, 150, ...arc(200, 150, 140, 330, 360, 8), 340, 150)), ...k(COL.ol, E(200, 270, 24, 36), C(200, 220, 22), R(188, 300, 12, 40, 5), R(202, 300, 12, 40, 5)), ...cloud(40, 330, 1)], 'M60 150 L190 265 M140 150 L194 262 M340 150 L210 265 M260 150 L206 262'),
  LT('parade', 'Republic Day Parade', 'गणतंत्र दिवस परेड', 'On Republic Day, soldiers march in a grand parade in New Delhi.',
    [...sky(), ...ground(300, '#BDBDBD'), ...[[90, 190, 56], [200, 200, 62], [310, 190, 56]].flatMap(([x, y, r]) => [...person(x, y, r * 0.55, { shirt: COL.ol, mustache: x === 200 }), ...k(COL.ol, P(...arc(x, y - r * 0.33, r * 0.58, 180, 360, 8)), R(x - r * 0.64, y - r * 0.36, r * 1.28, 8, 4)), ...k(COL.rd, E(x, y - r * 0.95, 5, 14))]), ...k(COL.saf, R(160, 60, 80, 20)), ...k(COL.wh, R(160, 80, 80, 20)), ...k(COL.ing, R(160, 100, 80, 20))]),
];
