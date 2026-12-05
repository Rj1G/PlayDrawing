import React, { createContext, useContext, useEffect, useState, useCallback, useMemo } from 'react';
import { loadSettings, saveSettings, DEFAULT_SETTINGS } from '../storage/drawingStorage';
import { setSoundEnabled, setMusicEnabled } from '../utils/sound';

const Ctx = createContext({ settings: DEFAULT_SETTINGS, update: () => {}, ready: false });

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let alive = true;
    loadSettings().then((s) => {
      if (!alive) return;
      setSettings(s);
      setSoundEnabled(s.sound);
      setMusicEnabled(s.music);
      setReady(true);
    });
    return () => {
      alive = false;
    };
  }, []);

  const update = useCallback((patch) => {
    setSettings((prev) => {
      const next = { ...prev, ...patch };
      saveSettings(next).catch(() => {});
      if ('sound' in patch) setSoundEnabled(next.sound);
      if ('music' in patch) setMusicEnabled(next.music);
      return next;
    });
  }, []);

  const value = useMemo(() => ({ settings, update, ready }), [settings, update, ready]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useSettings = () => useContext(Ctx);
