import React, { useRef, useState, useMemo } from 'react';
import { View, PanResponder, StyleSheet } from 'react-native';
import Svg, { Defs, LinearGradient, Stop, Rect } from 'react-native-svg';
import { theme } from '../theme/colors';

const KNOB = 28;

// Chhota custom slider (extra dependency nahi). colors = optional gradient track.
export default function Slider({ value, min = 0, max = 1, onChange, colors, color = theme.purple, disabled }) {
  const [w, setW] = useState(1);
  const wRef = useRef(1);
  wRef.current = w;
  const cb = useRef(onChange);
  cb.current = onChange;
  const range = useRef({ min, max });
  range.current = { min, max };
  const dis = useRef(disabled);
  dis.current = disabled;
  const start = useRef(0);

  const pan = useMemo(() => {
    const emit = (frac) => {
      const f = Math.min(1, Math.max(0, frac));
      const r = range.current;
      cb.current(r.min + (r.max - r.min) * f);
    };
    return PanResponder.create({
      onStartShouldSetPanResponder: () => !dis.current,
      onMoveShouldSetPanResponder: () => !dis.current,
      onPanResponderTerminationRequest: () => false,
      onPanResponderGrant: (e) => {
        start.current = e.nativeEvent.locationX / wRef.current;
        emit(start.current);
      },
      onPanResponderMove: (e, g) => emit(start.current + g.dx / wRef.current),
    });
  }, []);

  const frac = Math.min(1, Math.max(0, (value - min) / (max - min || 1)));
  const left = Math.min(w - KNOB, Math.max(0, frac * w - KNOB / 2));

  return (
    <View
      style={[styles.wrap, disabled && { opacity: 0.45 }]}
      onLayout={(e) => setW(e.nativeEvent.layout.width || 1)}
      {...pan.panHandlers}
    >
      <View style={styles.track} pointerEvents="none">
        {colors ? (
          <Svg width="100%" height="100%">
            <Defs>
              <LinearGradient id="g" x1="0" y1="0" x2="1" y2="0">
                {colors.map((c, i) => (
                  <Stop key={i} offset={`${(i / (colors.length - 1)) * 100}%`} stopColor={c} />
                ))}
              </LinearGradient>
            </Defs>
            <Rect x="0" y="0" width="100%" height="100%" fill="url(#g)" />
          </Svg>
        ) : (
          <View style={{ flex: 1, backgroundColor: '#E4DCF7' }}>
            <View style={{ width: `${frac * 100}%`, height: '100%', backgroundColor: color }} />
          </View>
        )}
      </View>
      <View pointerEvents="none" style={[styles.knob, { left, borderColor: color }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { height: 40, justifyContent: 'center' },
  track: { height: 14, borderRadius: 7, overflow: 'hidden' },
  knob: {
    position: 'absolute',
    top: 6,
    width: KNOB,
    height: KNOB,
    borderRadius: KNOB / 2,
    backgroundColor: '#fff',
    borderWidth: 4,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 2 },
  },
});
