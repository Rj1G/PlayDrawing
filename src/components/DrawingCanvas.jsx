import React, { useRef, useMemo, useImperativeHandle, forwardRef, useState, useEffect, memo } from 'react';
import { View, Text, Animated, PanResponder, StyleSheet } from 'react-native';
import Svg, { Rect, Polygon, Path, G, Text as SvgText } from 'react-native-svg';
import { captureRef } from 'react-native-view-shot';
import { VB, clamp, strokeParts, strokeNear, uid } from '../utils/drawingUtils';
import { hitRegion } from '../utils/geometry';

const r1 = (n) => Math.round(n * 10) / 10;
const TOOL_ICON = { pencil: '✏️', brush: '🖌️', crayon: '🖍️', marker: '🖊️', rainbow: '🌈', eraser: '🧽', fill: '💧' };

const StrokeView = memo(function StrokeView({ stroke, bg }) {
  const parts = strokeParts(stroke, bg);
  return (
    <G>
      {parts.map((p, i) => (
        <Path
          key={i}
          d={p.d}
          stroke={p.c}
          strokeWidth={p.w}
          strokeOpacity={p.o}
          strokeLinecap={p.cap}
          strokeLinejoin="round"
          strokeDasharray={p.dash}
          fill="none"
        />
      ))}
    </G>
  );
});

// Committed strokes: sirf tab re-render hote hain jab strokes array badalta hai.
const StrokesLayer = memo(function StrokesLayer({ strokes, bg }) {
  return (
    <G>
      {strokes.map((s) => (
        <StrokeView key={s.id} stroke={s} bg={bg} />
      ))}
    </G>
  );
});

const FillsLayer = memo(function FillsLayer({ render, fills }) {
  return (
    <G>
      {render.fills.map((pts, i) => (
        <Polygon key={i} points={pts} fill={fills[i] || '#FFFFFF'} />
      ))}
    </G>
  );
});

const OutlineLayer = memo(function OutlineLayer({ render }) {
  return (
    <G>
      <Path d={render.outline} fill="none" stroke="#222222" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
      {render.linesD ? (
        <Path d={render.linesD} fill="none" stroke="#222222" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
      ) : null}
      {render.labels.map((l, i) => (
        <SvgText key={i} x={l.x} y={l.y} fontSize={l.s} fontWeight="bold" fill="#222222" textAnchor="middle">
          {l.t}
        </SvgText>
      ))}
    </G>
  );
});

// Live stroke: sirf ye chhota component har frame re-render hota hai.
const LiveLayer = forwardRef(function LiveLayer({ bg }, ref) {
  const [stroke, setStroke] = useState(null);
  useImperativeHandle(ref, () => ({ set: setStroke }), []);
  return stroke ? <StrokeView stroke={stroke} bg={bg} /> : null;
});

const DrawingCanvas = forwardRef(function DrawingCanvas(props, ref) {
  const { size, doc, render } = props;
  const liveRef = useRef(null);
  const wrapRef = useRef(null);
  const P = useRef(props);
  P.current = props;
  const cur = useRef({ x: new Animated.Value(0), y: new Animated.Value(0), o: new Animated.Value(0) }).current;
  const g = useRef({ active: false, pts: [], start: [0, 0], moved: false, erased: new Set(), raf: 0, seed: 0, stroke: null });

  useImperativeHandle(ref, () => ({ capture: (opts) => captureRef(wrapRef, opts) }), []);

  useEffect(
    () => () => {
      if (g.current.raf) cancelAnimationFrame(g.current.raf);
    },
    []
  );

  const pan = useMemo(() => {
    const toVB = (e) => {
      const k = VB / P.current.size;
      return [clamp(e.nativeEvent.locationX * k, 0, VB), clamp(e.nativeEvent.locationY * k, 0, VB)];
    };
    const place = (e) => {
      const sz = P.current.size;
      cur.x.setValue(clamp(e.nativeEvent.locationX, 0, sz));
      cur.y.setValue(clamp(e.nativeEvent.locationY, 0, sz));
    };
    const flush = () => {
      const s = g.current;
      s.raf = 0;
      if (liveRef.current) liveRef.current.set(s.stroke ? { ...s.stroke, pts: s.pts.slice() } : null);
    };
    const schedule = () => {
      const s = g.current;
      if (!s.raf) s.raf = requestAnimationFrame(flush);
    };
    const eraseAt = (x, y) => {
      const p = P.current;
      const r = p.brushSize * 0.8;
      p.doc.strokes.forEach((st) => {
        if (!g.current.erased.has(st.id) && strokeNear(st, x, y, r)) g.current.erased.add(st.id);
      });
    };
    const finish = () => {
      const s = g.current;
      if (!s.active) return;
      s.active = false;
      cur.o.setValue(0);
      if (s.raf) {
        cancelAnimationFrame(s.raf);
        s.raf = 0;
      }
      const p = P.current;
      if (liveRef.current) liveRef.current.set(null);
      s.stroke = null;

      if (p.tool === 'fill') {
        if (!s.moved) {
          let key = 'bg';
          if (p.render) {
            const i = hitRegion(p.render, s.start[0], s.start[1]);
            if (i >= 0) key = String(i);
          }
          p.onFill(key);
        }
        return;
      }
      if (p.tool === 'eraser' && p.render) {
        if (s.erased.size) p.onEraseStrokes(s.erased);
        else if (!s.moved) {
          const i = hitRegion(p.render, s.start[0], s.start[1]);
          if (i >= 0) p.onEraseFill(String(i));
        }
        return;
      }
      if (s.pts.length >= 2) {
        const erase = p.tool === 'eraser';
        p.onStroke({
          id: uid(),
          tool: p.tool,
          color: erase ? null : p.color,
          width: p.brushSize,
          opacity: erase ? 1 : p.opacity,
          pts: s.pts.map(r1),
          seed: s.seed,
        });
      }
    };

    return PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderTerminationRequest: () => false,
      onPanResponderGrant: (e) => {
        const s = g.current;
        const p = P.current;
        const [x, y] = toVB(e);
        place(e);
        cur.o.setValue(1);
        s.active = true;
        s.start = [x, y];
        s.moved = false;
        s.pts = [x, y];
        s.erased = new Set();
        s.seed = Math.floor(Math.random() * 360);
        if (p.tool === 'fill') return;
        if (p.tool === 'eraser' && p.render) {
          eraseAt(x, y);
          s.stroke = { id: 'trail', tool: 'trail', color: null, width: p.brushSize, opacity: 1 };
        } else {
          const erase = p.tool === 'eraser';
          s.stroke = {
            id: 'live',
            tool: p.tool,
            color: erase ? null : p.color,
            width: p.brushSize,
            opacity: erase ? 1 : p.opacity,
            seed: s.seed,
          };
        }
        schedule();
      },
      onPanResponderMove: (e) => {
        const s = g.current;
        if (!s.active) return;
        place(e);
        const p = P.current;
        const [x, y] = toVB(e);
        const lx = s.pts[s.pts.length - 2];
        const ly = s.pts[s.pts.length - 1];
        if (Math.hypot(x - lx, y - ly) < 1.2) return;
        s.pts.push(x, y);
        if (Math.hypot(x - s.start[0], y - s.start[1]) > 8) s.moved = true;
        if (p.tool === 'fill') return;
        if (p.tool === 'eraser' && p.render) eraseAt(x, y);
        schedule();
      },
      onPanResponderRelease: finish,
      onPanResponderTerminate: finish,
    });
  }, []);

  const kpx = size / VB;
  const t = props.tool;
  const mult = t === 'pencil' ? 0.5 : t === 'marker' ? 1.3 : t === 'eraser' ? 1.6 : 1;
  const ringD = Math.max(12, props.brushSize * mult * kpx);
  const icon = TOOL_ICON[t] || '🖌️';
  const isErase = t === 'eraser';
  const ringFill = isErase ? 'rgba(255,255,255,0.55)' : t === 'rainbow' ? 'rgba(224,64,251,0.25)' : `${props.color}66`;

  return (
    <View style={{ width: size, height: size }}>
      <View style={[styles.frame, { width: size, height: size }]}>
        <View ref={wrapRef} collapsable={false} style={{ width: size, height: size, backgroundColor: '#fff' }}>
          <Svg width={size} height={size} viewBox={`0 0 ${VB} ${VB}`}>
            <Rect x="0" y="0" width={VB} height={VB} fill={doc.bg} />
            {render ? <FillsLayer render={render} fills={doc.fills} /> : null}
            <StrokesLayer strokes={doc.strokes} bg={doc.bg} />
            <LiveLayer ref={liveRef} bg={doc.bg} />
            {render ? <OutlineLayer render={render} /> : null}
          </Svg>
        </View>
        <View style={StyleSheet.absoluteFill} {...pan.panHandlers} />
      </View>
      {/* Tool cursor: ungli ke saath chalta hai (capture me nahi aata) */}
      <Animated.View pointerEvents="none" style={[styles.cursor, { opacity: cur.o, transform: [{ translateX: cur.x }, { translateY: cur.y }] }]}>
        {t !== 'fill' ? (
          <View style={[styles.ring, { width: ringD + 4, height: ringD + 4, borderRadius: (ringD + 4) / 2, left: -(ringD + 4) / 2, top: -(ringD + 4) / 2 }]}>
            <View style={{ flex: 1, borderRadius: ringD / 2, borderWidth: 1.5, borderColor: isErase ? '#666' : '#222', backgroundColor: ringFill }} />
          </View>
        ) : (
          <View style={styles.dot} />
        )}
        <Text style={styles.toolIcon}>{icon}</Text>
      </Animated.View>
    </View>
  );
});

export default DrawingCanvas;

const styles = StyleSheet.create({
  frame: { overflow: 'hidden', backgroundColor: '#fff', borderRadius: 20 },
  cursor: { position: 'absolute', left: 0, top: 0, width: 0, height: 0 },
  ring: { position: 'absolute', backgroundColor: 'rgba(255,255,255,0.9)', padding: 2 },
  dot: { position: 'absolute', left: -4, top: -4, width: 8, height: 8, borderRadius: 4, backgroundColor: '#222', borderWidth: 1.5, borderColor: '#fff' },
  toolIcon: { position: 'absolute', left: 4, top: -42, fontSize: 34, lineHeight: 40, textShadowColor: 'rgba(0,0,0,0.35)', textShadowRadius: 4, textShadowOffset: { width: 1, height: 2 } },
});
