import React, { memo, useMemo } from 'react';
import Svg, { Rect, Polygon, Path, Text as SvgText } from 'react-native-svg';
import { getRender } from '../utils/geometry';
import { AUTO_COLORS } from '../data/colors';

// Template ka preview. guide=true => asli reference colors (learning), colored=true => auto pastel, warna outline.
function TemplateThumb({ template, size, colored = false, guide = false, seed = 0 }) {
  const render = useMemo(() => getRender(template), [template]);
  return (
    <Svg width={size} height={size} viewBox="0 0 400 400">
      <Rect x="0" y="0" width="400" height="400" fill="#FFFFFF" />
      {render.fills.map((pts, i) => {
        let fill = '#FFFFFF';
        if (guide) fill = template.shapes[i].c || '#FFFFFF';
        else if (colored) fill = AUTO_COLORS[(i * 3 + seed) % AUTO_COLORS.length];
        return <Polygon key={i} points={pts} fill={fill} />;
      })}
      <Path d={render.outline} fill="none" stroke="#222" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
      {render.linesD ? <Path d={render.linesD} fill="none" stroke="#222" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" /> : null}
      {render.labels.map((l, i) => (
        <SvgText key={i} x={l.x} y={l.y} fontSize={l.s} fontWeight="bold" fill="#222" textAnchor="middle">
          {l.t}
        </SvgText>
      ))}
    </Svg>
  );
}

export default memo(TemplateThumb);
