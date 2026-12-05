import AsyncStorage from '@react-native-async-storage/async-storage';
import * as fs from './fileSystem';
import { uid } from '../utils/drawingUtils';
import { ACHIEVEMENTS } from '../data/achievements';

const K_DRAWINGS = 'ginni:drawings';
const K_SETTINGS = 'ginni:settings';
const K_STATS = 'ginni:stats';
const K_ACH = 'ginni:achievements';

async function readJson(key, fallback) {
  try {
    const raw = await AsyncStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    return fallback;
  }
}
const writeJson = (key, value) => AsyncStorage.setItem(key, JSON.stringify(value));

// ---------- settings ----------
export const DEFAULT_SETTINGS = { sound: true, music: false, brushSize: 10 };
export async function loadSettings() {
  return { ...DEFAULT_SETTINGS, ...(await readJson(K_SETTINGS, {})) };
}
export const saveSettings = (s) => writeJson(K_SETTINGS, s);

// ---------- drawings ----------
export async function listDrawings() {
  const list = await readJson(K_DRAWINGS, []);
  return list.sort((a, b) => b.updatedAt - a.updatedAt);
}

export async function getDrawingMeta(id) {
  const list = await readJson(K_DRAWINGS, []);
  return list.find((d) => d.id === id) || null;
}

export async function loadDrawingDoc(id) {
  const txt = await fs.readText(`${id}.json`);
  return JSON.parse(txt);
}

// Naya ya purana drawing save karta hai. thumbTmpUri = captured PNG ka temp file.
export async function saveDrawing({ id, name, templateId, doc, thumbTmpUri }) {
  const list = await readJson(K_DRAWINGS, []);
  const existing = id ? list.find((d) => d.id === id) : null;
  const drawingId = existing ? existing.id : uid();
  const now = Date.now();

  await fs.writeText(`${drawingId}.json`, JSON.stringify(doc));
  const imgName = `${drawingId}_${now}.png`;
  const imgUri = await fs.copyIn(thumbTmpUri, imgName);
  if (existing && existing.imageName) await fs.remove(existing.imageName);

  const meta = {
    id: drawingId,
    name: (name || '').trim() || 'My Drawing',
    templateId: templateId || null,
    imageName: imgName,
    image: imgUri,
    createdAt: existing ? existing.createdAt : now,
    updatedAt: now,
  };
  const next = existing ? list.map((d) => (d.id === drawingId ? meta : d)) : [meta, ...list];
  await writeJson(K_DRAWINGS, next);

  let unlocked = [];
  if (!existing) {
    const stats = await readJson(K_STATS, { free: 0, colored: 0 });
    if (templateId) stats.colored += 1;
    else stats.free += 1;
    await writeJson(K_STATS, stats);
    unlocked = await checkAchievements(stats);
  }
  return { meta, isNew: !existing, unlocked };
}

export async function renameDrawing(id, name) {
  const list = await readJson(K_DRAWINGS, []);
  const next = list.map((d) => (d.id === id ? { ...d, name: name.trim() || d.name } : d));
  await writeJson(K_DRAWINGS, next);
}

async function removeFiles(d) {
  await fs.remove(`${d.id}.json`);
  if (d.imageName) await fs.remove(d.imageName);
}

export async function deleteDrawing(id) {
  const list = await readJson(K_DRAWINGS, []);
  const d = list.find((x) => x.id === id);
  if (d) await removeFiles(d);
  await writeJson(K_DRAWINGS, list.filter((x) => x.id !== id));
}

export async function clearGallery() {
  const list = await readJson(K_DRAWINGS, []);
  for (const d of list) await removeFiles(d);
  await writeJson(K_DRAWINGS, []);
}

// ---------- achievements ----------
export const getStats = () => readJson(K_STATS, { free: 0, colored: 0 });
export const getUnlocked = () => readJson(K_ACH, {});

async function checkAchievements(stats) {
  const have = await readJson(K_ACH, {});
  const fresh = [];
  ACHIEVEMENTS.forEach((a) => {
    if (!have[a.id] && a.check(stats)) {
      have[a.id] = Date.now();
      fresh.push(a);
    }
  });
  if (fresh.length) await writeJson(K_ACH, have);
  return fresh;
}
