// Learning categories (part A): family, historical places, gods
import { C, E, R, P, S, arc, star, ring, thick, tri, T, COL, k, face, person, pill, LT } from './shapeKit';

const sky = (c = COL.sky) => k(c, R(0, 0, 400, 360));
const ground = (y, c = COL.lg) => k(c, R(0, y, 400, 360 - y));
const dome = (cx, cy, r, c) => k(c, P(...arc(cx, cy, r, 180, 360, 8)));

// ---------------- FAMILY ----------------
const treeFaces = [
  ['Dada ji', 125, 80, 27, { hair: '#EEEEEE', mustache: '#EEEEEE', glasses: true }],
  ['Dadi ji', 275, 80, 27, { hair: '#EEEEEE', bun: true, bindi: true }],
  ['Papa', 80, 180, 26, { mustache: true }],
  ['Mummy', 320, 180, 26, { long: true, bindi: true }],
  ['Bhai', 150, 262, 24, { hair: '#5D4037' }],
  ['Behen', 250, 262, 24, { pig: true, bindi: false }],
  ['Baby', 200, 170, 22, { baby: true }],
];
const treePills = treeFaces.map(([t, x, y, r]) => pill(x, y + r + 14, t));

export const family = [
  (() => {
    const t = LT('familytree', 'Family Tree', 'परिवार का पेड़', 'A family tree shows who is in our family: grandparents, parents and children.',
      [...sky(), ...ground(330), ...k(COL.br, P(165, 345, 182, 270, 218, 270, 235, 345)), ...k(COL.lg, C(200, 165, 165)),
        ...treeFaces.flatMap(([, x, y, r, o]) => face(x, y, r, o)), ...treePills.map((p) => p.shape)]);
    t.labels = [...t.labels, ...treePills.map((p) => p.label)];
    return t;
  })(),
  LT('dada', 'Dada ji', 'दादा जी', 'Dada ji is your father\'s father. He tells you the best stories.',
    [...sky(COL.cr), ...person(200, 150, 92, { hair: '#EEEEEE', mustache: '#EEEEEE', glasses: true, shirt: '#FFFFFF' }), ...k(COL.br, P(thick([320, 340, 320, 200], 12)), C(320, 195, 22))]),
  LT('dadi', 'Dadi ji', 'दादी जी', 'Dadi ji is your father\'s mother. She loves you very much.',
    [...sky(COL.cr), ...person(200, 150, 92, { hair: '#EEEEEE', bun: true, bindi: true, shirt: '#E91E63', back: [] }), ...k('#F8BBD0', P(100, 345, 140, 250, 200, 280, 260, 250, 300, 345))]),
  LT('papa', 'Papa', 'पापा', 'Papa works hard and takes care of the family.',
    [...sky(COL.cr), ...person(200, 150, 92, { mustache: true, shirt: '#1E88E5' }), ...k(COL.rd, P(200, 255, 180, 290, 200, 345, 220, 290))]),
  LT('mummy', 'Mummy', 'मम्मी', 'Mummy cooks, teaches and gives the warmest hugs.',
    [...sky(COL.cr), ...person(200, 150, 92, { long: true, bindi: true, shirt: '#8E24AA' }), ...k(COL.gd, C(200, 262, 12))]),
  LT('bhai', 'Bhai', 'भाई', 'A brother plays and shares with you.',
    [...sky(COL.cr), ...person(200, 160, 88, { hair: '#5D4037', shirt: '#43A047' }), ...k(COL.rd, P(...arc(200, 90, 70, 180, 360), 270, 100, 130, 100))]),
  LT('behen', 'Behen', 'बहन', 'A sister is a friend for life. On Raksha Bandhan she ties a rakhi.',
    [...sky(COL.cr), ...person(200, 160, 88, { pig: true, shirt: '#FF6FB5' }), ...k(COL.rd, C(130, 95, 16), C(270, 95, 16))]),
  LT('baby', 'Baby', 'बच्चा', 'A baby needs milk, sleep and lots of love.',
    [...sky(COL.cr), ...k('#FFFFFF', E(200, 290, 105, 70)), ...k('#B3E5FC', R(140, 265, 120, 60, 24)), ...face(200, 180, 100, { baby: true }), ...k(COL.pk, E(200, 120, 20, 12))]),
  LT('ghar', 'Our Home', 'हमारा घर', 'A home keeps the family safe and warm.',
    [...sky(), ...ground(290), ...k('#FFE0B2', R(90, 170, 220, 140, 6)), ...k(COL.rd, P(65, 180, 200, 70, 335, 180)), ...k(COL.br, R(175, 235, 50, 75, 6)), ...k(COL.lb, R(110, 205, 45, 45, 6), R(245, 205, 45, 45, 6)), ...k(COL.rd, R(270, 85, 26, 55)), ...k(COL.gd, C(340, 50, 32)), ...k(COL.dg, R(35, 245, 16, 55)), ...k(COL.gr, C(43, 225, 34))]),
  LT('portrait', 'My Family', 'मेरा परिवार', 'Every family is special. Who is in yours?',
    [...sky(COL.cr), ...person(95, 190, 50, { mustache: true, shirt: '#1E88E5' }), ...person(180, 190, 50, { long: true, bindi: true, shirt: '#8E24AA' }), ...person(265, 210, 42, { hair: '#5D4037', shirt: '#43A047' }), ...person(340, 215, 38, { pig: true, shirt: '#FF6FB5' })]),
];

// ---------------- HISTORICAL PLACES ----------------
const crenel = (x0, x1, y, w, h, c) => k(c, ...Array.from({ length: Math.floor((x1 - x0) / (w * 2)) }, (_, i) => R(x0 + i * w * 2, y, w, h)));

export const historical = [
  LT('tajmahal', 'Taj Mahal', 'ताज महल', 'Shah Jahan built the Taj Mahal in Agra in memory of his wife Mumtaz Mahal. It is made of white marble.',
    [...sky(), ...ground(335, COL.lg), ...k(COL.lb, R(120, 322, 160, 18)), ...k(COL.mb, R(50, 150, 28, 175), R(322, 150, 28, 175), R(30, 300, 340, 26)),
      ...k(COL.mb, E(64, 148, 18, 16), E(336, 148, 18, 16)), ...k(COL.mb, R(110, 200, 180, 100), E(200, 160, 55, 62), E(130, 190, 24, 26), E(270, 190, 24, 26)),
      ...k(COL.gd, R(198, 85, 4, 24)), ...k('#795548', P(180, 300, 180, 240, ...arc(200, 240, 20, 180, 360, 10), 220, 300))]),
  LT('indiagate', 'India Gate', 'इंडिया गेट', 'India Gate in New Delhi remembers the brave soldiers who gave their lives.',
    [...sky(), ...ground(300), ...k('#9E9E9E', R(0, 300, 400, 30)), ...k(COL.st, R(105, 120, 190, 190), R(85, 95, 230, 34)), ...k(COL.sky, P(150, 310, 150, 215, ...arc(200, 215, 50, 180, 360, 10), 250, 310)), ...k(COL.st, R(185, 70, 30, 30)), ...k(COL.gd, C(200, 55, 10))]),
  LT('redfort', 'Red Fort', 'लाल किला', 'The Red Fort in Delhi is made of red sandstone. The flag is hoisted here on Independence Day.',
    [...sky(), ...ground(320), ...k('#B03A2E', R(20, 170, 360, 150)), ...crenel(20, 380, 150, 14, 24, '#B03A2E'), ...k('#8B2E22', P(150, 320, 150, 215, ...arc(200, 215, 50, 180, 360, 10), 250, 320)), ...k('#B03A2E', R(60, 120, 50, 60), R(290, 120, 50, 60)), ...dome(85, 120, 30, COL.wh), ...dome(315, 120, 30, COL.wh), ...dome(200, 160, 40, COL.wh), ...k(COL.saf, R(196, 60, 4, 60)), ...k(COL.saf, P(200, 60, 240, 72, 200, 84))]),
  LT('qutub', 'Qutub Minar', 'कुतुब मीनार', 'Qutub Minar in Delhi is a very tall tower, more than 70 metres high.',
    [...sky(), ...ground(330), ...k('#C0392B', P(160, 330, 240, 330, 228, 250, 172, 250)), ...k('#D35400', P(172, 250, 228, 250, 220, 180, 180, 180)), ...k('#E67E22', P(180, 180, 220, 180, 214, 115, 186, 115)), ...k('#C0392B', P(186, 115, 214, 115, 208, 70, 192, 70)), ...k('#E6C27A', R(150, 245, 100, 10, 4), R(155, 175, 90, 10, 4), R(160, 110, 80, 10, 4)), ...dome(200, 68, 14, COL.wh), ...k(COL.gd, R(198, 38, 4, 16))]),
  LT('gateway', 'Gateway of India', 'गेटवे ऑफ इंडिया', 'The Gateway of India is a big stone arch in Mumbai, next to the sea.',
    [...sky(), ...k(COL.bl, R(0, 300, 400, 60)), ...k('#E0C9A6', R(80, 150, 240, 160)), ...k(COL.st, R(60, 200, 40, 110), R(300, 200, 40, 110)), ...k('#795548', P(155, 310, 155, 230, ...arc(200, 230, 45, 180, 360, 10), 245, 310)), ...k('#E0C9A6', R(90, 100, 40, 55), R(270, 100, 40, 55), R(165, 110, 70, 45)), ...dome(110, 100, 22, COL.wh), ...dome(290, 100, 22, COL.wh), ...dome(200, 110, 38, COL.wh), ...k(COL.wh, E(120, 335, 40, 10), E(300, 330, 50, 10))]),
  LT('hawamahal', 'Hawa Mahal', 'हवा महल', 'Hawa Mahal in Jaipur is called the Palace of Winds. It has 953 small windows.',
    [...sky(), ...ground(335, COL.sa), ...k('#F8BBD0', R(70, 260, 260, 80), R(100, 190, 200, 72), R(130, 125, 140, 66), R(160, 70, 80, 56)), ...dome(200, 70, 30, '#F48FB1'), ...dome(145, 125, 24, '#F48FB1'), ...dome(255, 125, 24, '#F48FB1'),
      ...[[300, 5], [232, 4], [165, 3], [102, 2]].flatMap(([y, n]) => Array.from({ length: n }, (_, i) => k(COL.lb, R(200 - n * 22 + i * 44 + 5, y - 32, 24, 28, 10))).flat())]),
  LT('charminar', 'Charminar', 'चारमीनार', 'Charminar means four towers. It stands in Hyderabad.',
    [...sky(), ...ground(335, COL.sa), ...k('#E0C9A6', R(105, 190, 190, 150), R(70, 100, 30, 240), R(300, 100, 30, 240), R(175, 115, 50, 80)), ...dome(85, 100, 22, COL.wh), ...dome(315, 100, 22, COL.wh), ...dome(200, 115, 28, COL.wh), ...k('#795548', P(165, 340, 165, 265, ...arc(200, 265, 35, 180, 360, 10), 235, 340)), ...k(COL.lb, R(120, 215, 26, 30, 10), R(254, 215, 26, 30, 10)), ...k('#E0C9A6', R(60, 150, 50, 14), R(290, 150, 50, 14))]),
  LT('lotustemple', 'Lotus Temple', 'लोटस टेम्पल', 'The Lotus Temple in Delhi looks like a lotus flower. People of every religion can visit.',
    [...sky(), ...k(COL.lb, E(200, 335, 190, 24)), ...[[-62, 80], [62, 80], [-38, 100], [38, 100], [-16, 112], [16, 112]].map(([a, h]) => ({ ...E(200 + a * 1.5, 300 - h * 0.9, 26, h, a * 0.7), c: '#FFFFFF' })), ...k(COL.wh, E(200, 205, 28, 120))]),
  LT('pyramids', 'Pyramids', 'पिरामिड', 'The Great Pyramids of Egypt are very old tombs built for kings called pharaohs.',
    [...sky('#FFE0B2'), ...k(COL.gd, C(330, 70, 36)), ...ground(300, COL.sa), ...k('#E6C27A', P(40, 305, 150, 120, 260, 305)), ...k('#C9A24F', P(150, 120, 260, 305, 150, 305)), ...k('#E6C27A', P(200, 305, 285, 170, 370, 305)), ...k('#C9A24F', P(285, 170, 370, 305, 285, 305)), ...k('#E6C27A', P(10, 330, 60, 250, 110, 330))]),
  LT('eiffel', 'Eiffel Tower', 'एफिल टावर', 'The Eiffel Tower is a famous iron tower in Paris, France.',
    [...sky(), ...ground(335), ...k('#6D4C41', P(120, 335, 160, 220, 175, 220, 160, 335), P(280, 335, 240, 220, 225, 220, 240, 335), P(160, 220, 240, 220, 232, 190, 168, 190)), ...k('#795548', P(168, 190, 232, 190, 218, 120, 182, 120), P(182, 120, 218, 120, 208, 70, 192, 70)), ...k('#5D4037', R(150, 215, 100, 12, 3), R(170, 112, 60, 10, 3)), ...k('#795548', P(192, 70, 208, 70, 200, 25)), ...k('#795548', P(175, 335, 175, 290, ...arc(200, 290, 25, 180, 360, 10), 225, 290, 225, 335))]),
];

// ---------------- GODS (respectful, simple) ----------------
const crown = (cx, cy, w, c = COL.gd) => k(c, P(cx - w, cy, cx - w * 0.8, cy - w * 0.7, cx - w * 0.4, cy - w * 0.3, cx, cy - w * 0.95, cx + w * 0.4, cy - w * 0.3, cx + w * 0.8, cy - w * 0.7, cx + w, cy));
const eyesDark = (cx, cy, dx, r) => k(COL.bk, C(cx - dx, cy, r), C(cx + dx, cy, r));

export const gods = [
  LT('ganesha', 'Ganesha', 'गणेश जी', 'Ganesha has an elephant head. People pray to him for a good start and to remove problems.',
    [...sky('#FFF3E0'), ...k('#FFCC80', E(95, 175, 52, 72, 15), E(305, 175, 52, 72, -15)), ...k(COL.saf, R(115, 265, 170, 90, 34)), ...k('#FFB74D', C(200, 175, 92)), ...k(COL.gd, P(125, 118, 150, 55, 178, 90, 200, 40, 222, 90, 250, 55, 275, 118)), ...k(COL.rd, C(200, 70, 10)), ...k('#FFB74D', P(thick([200, 185, 200, 250, 235, 295, 268, 262], 44))), ...k(COL.wh, P(thick([165, 215, 140, 258], 16))), ...eyesDark(200, 165, 38, 8), ...k(COL.rd, R(190, 120, 20, 12, 6)), ...k('#FFE082', C(320, 318, 28)), ...k(COL.gd, R(150, 262, 100, 14, 6))], 'M170 130 L230 130 M178 140 L222 140'),
  LT('hanuman', 'Hanuman', 'हनुमान जी', 'Hanuman is very strong and brave. He is a great devotee of Lord Rama.',
    [...sky('#FFF3E0'), ...k(COL.br, P(thick([330, 350, 330, 190], 14))), ...k(COL.gd, C(330, 175, 38)), ...k(COL.saf, R(115, 265, 170, 90, 34)), ...k('#FFAB91', C(95, 190, 26), C(305, 190, 26)), ...k('#FF8A65', C(200, 185, 88)), ...k(COL.gd, P(125, 130, 150, 70, 178, 105, 200, 55, 222, 105, 250, 70, 275, 130)), ...k('#FFCCBC', E(200, 215, 58, 46)), ...eyesDark(200, 175, 36, 9), ...k(COL.bk, E(200, 205, 12, 8)), ...k(COL.rd, E(200, 232, 22, 8)), ...k(COL.rd, R(190, 122, 20, 12, 6))]),
  LT('krishna', 'Krishna', 'श्री कृष्ण', 'Krishna loves to play the flute. A peacock feather decorates his crown.',
    [...sky('#E8EAF6'), ...k(COL.yl, R(115, 265, 170, 90, 34)), ...k(COL.br, R(80, 300, 250, 14, 7, -14)), ...k('#5C9DFF', C(200, 185, 85)), ...k('#212121', E(200, 120, 90, 45)), ...k(COL.gd, P(135, 140, 160, 105, 200, 125, 240, 105, 265, 140)), ...k(COL.gr, E(200, 62, 18, 52)), ...k(COL.bl, C(200, 40, 12)), ...eyesDark(200, 180, 34, 8), ...k(COL.rd, E(200, 222, 22, 8)), ...k(COL.rd, R(190, 138, 20, 10, 5)), ...k(COL.pk, C(150, 205, 12), C(250, 205, 12))]),
  LT('shiva', 'Shiva', 'भगवान शिव', 'Shiva has a crescent moon on his head and holds a trishul. The river Ganga flows from his hair.',
    [...sky('#E3F2FD'), ...k(COL.gy, R(335, 80, 10, 270), P(320, 90, 320, 50, 340, 70, 360, 50, 360, 90)), ...k('#B0BEC5', R(115, 270, 170, 85, 34)), ...k('#90CAF9', C(200, 190, 82)), ...k(COL.bk, E(200, 120, 92, 55)), ...k(COL.sv, P(...arc(200, 78, 28, -40, 220, 10))), ...k(COL.lb, E(200, 78, 8, 24)), ...eyesDark(200, 185, 34, 8), ...k(COL.rd, C(200, 150, 8)), ...k(COL.gr, P(thick([135, 255, 200, 285, 265, 255], 18))), ...k(COL.rd, E(200, 225, 20, 7))], 'M165 160 L235 160 M170 168 L230 168'),
  LT('ram', 'Shri Ram', 'श्री राम', 'Shri Ram carries a bow and arrow. Diwali celebrates his return home.',
    [...sky('#E0F7FA'), ...k(COL.saf, R(115, 255, 150, 95, 34)), ...k('#80DEEA', C(190, 170, 72)), ...k('#212121', E(190, 115, 76, 36)), ...crown(190, 108, 55), ...eyesDark(190, 168, 30, 7), ...k(COL.rd, E(190, 205, 18, 7)), ...k(COL.br, P(thick(arc(150, 195, 165, -55, 55, 8), 12))), ...k(COL.wh, R(130, 292, 230, 8, 4)), ...k(COL.sv, P(358, 296, 340, 281, 340, 311))], 'M240 61 L240 329'),
  LT('lakshmi', 'Lakshmi', 'लक्ष्मी माता', 'Goddess Lakshmi sits on a lotus. People pray to her on Diwali.',
    [...sky('#FFF8E1'), ...k(COL.gd, C(200, 125, 105)), ...ring(200, 305, 7, 62, 44, 18).map((e) => ({ ...e, c: COL.pk })), ...k(COL.rd, R(120, 235, 160, 90, 34)), ...k(COL.sk, C(200, 135, 62)), ...k('#212121', E(200, 98, 66, 34)), ...crown(200, 92, 50), ...eyesDark(200, 135, 24, 6), ...k(COL.rd, E(200, 162, 15, 6), C(200, 108, 5)), ...k(COL.gd, C(60, 190, 20), C(340, 190, 20), C(70, 260, 18), C(330, 270, 18))]),
  LT('saraswati', 'Saraswati', 'सरस्वती माता', 'Saraswati plays the veena. She is the goddess of knowledge and music.',
    [...sky('#E8F5E9'), ...k(COL.wh, C(200, 135, 100)), ...ring(200, 305, 7, 62, 44, 18).map((e) => ({ ...e, c: COL.wh })), ...k(COL.wh, R(120, 235, 160, 90, 34)), ...k(COL.sk, C(200, 135, 58)), ...k('#212121', E(200, 100, 62, 30)), ...crown(200, 95, 46, COL.sv), ...eyesDark(200, 135, 22, 6), ...k(COL.rd, E(200, 160, 14, 6)), ...k(COL.br, P(thick([75, 330, 160, 245, 250, 150], 14))), ...k(COL.br, E(75, 330, 34, 26, -40))]),
  LT('durga', 'Durga Maa', 'दुर्गा माँ', 'Durga Maa has many arms and rides a lion. She stands for courage.',
    [...sky('#FFEBEE'), ...k(COL.gd, C(200, 140, 118)), ...[-70, -40, 40, 70].map((a) => ({ ...E(200 + 100 * Math.sin((a * Math.PI) / 180), 235 - 20, 20, 75, a), c: COL.sk })), ...k(COL.rd, R(125, 235, 150, 115, 34)), ...k(COL.sk, C(200, 145, 58)), ...k('#212121', E(200, 108, 62, 30)), ...crown(200, 102, 48), ...eyesDark(200, 145, 22, 6), ...k(COL.rd, E(200, 172, 14, 6), C(200, 120, 6)), ...k(COL.gd, E(200, 330, 60, 24))]),
  LT('diya', 'Diya', 'दीया', 'A diya is a small oil lamp. We light diyas on Diwali.',
    [...sky('#1A237E'), ...k(COL.gd, P(star(70, 70, 16, 7)), P(star(330, 60, 14, 6)), P(star(340, 200, 12, 5))), ...k(COL.or, S(200, 70, 245, 140, 240, 200, 200, 225, 160, 200, 155, 140)), ...k(COL.yl, S(200, 125, 222, 165, 215, 195, 200, 205, 185, 195, 178, 165)), ...k('#B71C1C', P(80, 245, 320, 245, 280, 325, 120, 325)), ...k('#E53935', E(200, 245, 120, 26)), ...k(COL.gd, R(150, 320, 100, 14, 6))]),
  LT('mandir', 'Mandir', 'मंदिर', 'A mandir is a temple where people pray with love.',
    [...sky(), ...ground(325), ...k(COL.wh, R(100, 190, 200, 140)), ...k(COL.saf, P(100, 190, 200, 60, 300, 190)), ...k(COL.saf, P(145, 120, 200, 40, 255, 120)), ...k(COL.gd, R(198, 10, 4, 36)), ...k(COL.rd, P(202, 14, 236, 24, 202, 34)), ...k(COL.br, P(170, 330, 170, 260, ...arc(200, 260, 30, 180, 360, 10), 230, 330)), ...k(COL.gd, C(130, 240, 12), C(270, 240, 12)), ...k('#E0E0E0', R(80, 322, 240, 10), R(70, 332, 260, 10))]),
];
