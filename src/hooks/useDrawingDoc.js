import { useReducer, useRef, useCallback } from 'react';
import { emptyDoc, isDocEmpty } from '../utils/drawingUtils';

const MAX_HISTORY = 60;

function reducer(state, action) {
  switch (action.type) {
    case 'apply': {
      const next = action.fn(state.present);
      if (next === state.present) return state;
      return { present: next, past: [...state.past, state.present].slice(-MAX_HISTORY), future: [] };
    }
    case 'undo': {
      if (!state.past.length) return state;
      return {
        present: state.past[state.past.length - 1],
        past: state.past.slice(0, -1),
        future: [state.present, ...state.future],
      };
    }
    case 'redo': {
      if (!state.future.length) return state;
      return { present: state.future[0], past: [...state.past, state.present], future: state.future.slice(1) };
    }
    case 'load':
      return { present: action.doc, past: [], future: [] };
    default:
      return state;
  }
}

// Doc = { bg, strokes[], fills{} }. Har change ek snapshot hai, isliye undo/redo bharosemand hai.
export default function useDrawingDoc(initial) {
  const [state, dispatch] = useReducer(reducer, null, () => ({
    present: initial || emptyDoc(),
    past: [],
    future: [],
  }));
  const savedRef = useRef(state.present);
  const latest = useRef(state);
  latest.current = state;
  const [, force] = useReducer((x) => x + 1, 0);

  const apply = useCallback((fn) => dispatch({ type: 'apply', fn }), []);

  const addStroke = useCallback((stroke) => apply((d) => ({ ...d, strokes: [...d.strokes, stroke] })), [apply]);

  const fillRegion = useCallback(
    (key, color) =>
      apply((d) => {
        if (key === 'bg') return d.bg === color ? d : { ...d, bg: color };
        if (d.fills[key] === color) return d;
        return { ...d, fills: { ...d.fills, [key]: color } };
      }),
    [apply]
  );

  const clearFill = useCallback(
    (key) =>
      apply((d) => {
        if (!(key in d.fills)) return d;
        const fills = { ...d.fills };
        delete fills[key];
        return { ...d, fills };
      }),
    [apply]
  );

  const removeStrokes = useCallback(
    (ids) =>
      apply((d) => {
        const strokes = d.strokes.filter((s) => !ids.has(s.id));
        return strokes.length === d.strokes.length ? d : { ...d, strokes };
      }),
    [apply]
  );

  const clearAll = useCallback(() => apply((d) => (isDocEmpty(d) ? d : emptyDoc())), [apply]);
  const undo = useCallback(() => dispatch({ type: 'undo' }), []);
  const redo = useCallback(() => dispatch({ type: 'redo' }), []);
  const load = useCallback((doc) => {
    dispatch({ type: 'load', doc });
    savedRef.current = doc;
  }, []);
  const markSaved = useCallback(() => {
    savedRef.current = latest.current.present;
    force();
  }, []);

  return {
    doc: state.present,
    canUndo: state.past.length > 0,
    canRedo: state.future.length > 0,
    dirty: savedRef.current !== state.present,
    addStroke,
    fillRegion,
    clearFill,
    removeStrokes,
    clearAll,
    undo,
    redo,
    load,
    markSaved,
    getDoc: () => latest.current.present,
  };
}
