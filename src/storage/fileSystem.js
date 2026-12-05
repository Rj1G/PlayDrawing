// expo-file-system ke alag-alag SDK versions ke liye chhota compatibility layer.
let legacy = null;
let modern = null;
try {
  // SDK 54+: purana API 'expo-file-system/legacy' me hai
  legacy = require('expo-file-system/legacy');
} catch (e) {
  try {
    const fs = require('expo-file-system');
    if (fs && fs.writeAsStringAsync) legacy = fs; // SDK 53 aur purane
    else modern = fs;
  } catch (e2) {
    legacy = null;
  }
}

const rootLegacy = () => `${legacy.documentDirectory}ginni/`;

export async function ensureDir() {
  if (legacy) {
    const info = await legacy.getInfoAsync(rootLegacy());
    if (!info.exists) await legacy.makeDirectoryAsync(rootLegacy(), { intermediates: true });
    return rootLegacy();
  }
  const dir = new modern.Directory(modern.Paths.document, 'ginni');
  if (!dir.exists) dir.create({ intermediates: true, idempotent: true });
  return `${dir.uri}${dir.uri.endsWith('/') ? '' : '/'}`;
}

export async function writeText(name, text) {
  const base = await ensureDir();
  if (legacy) {
    await legacy.writeAsStringAsync(base + name, text);
  } else {
    const f = new modern.File(modern.Paths.document, 'ginni', name);
    if (!f.exists) f.create();
    f.write(text);
  }
  return base + name;
}

export async function readText(name) {
  const base = await ensureDir();
  if (legacy) return legacy.readAsStringAsync(base + name);
  const f = new modern.File(modern.Paths.document, 'ginni', name);
  return f.text();
}

export async function copyIn(fromUri, name) {
  const base = await ensureDir();
  if (legacy) {
    await legacy.copyAsync({ from: fromUri, to: base + name });
  } else {
    const src = new modern.File(fromUri);
    const dest = new modern.File(modern.Paths.document, 'ginni', name);
    if (dest.exists) dest.delete();
    src.copy(dest);
  }
  return base + name;
}

export async function remove(name) {
  try {
    const base = await ensureDir();
    if (legacy) await legacy.deleteAsync(base + name, { idempotent: true });
    else {
      const f = new modern.File(modern.Paths.document, 'ginni', name);
      if (f.exists) f.delete();
    }
  } catch (e) {
    /* ignore */
  }
}
