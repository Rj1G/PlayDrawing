import React, { memo, useMemo } from 'react';
import Svg, { Rect, Polygon, Path } from 'react-native-svg';
import { getRender } from '../utils/geometry';
import { AUTO_COLORS } from '../data/colors';

// Template ka chhota preview. colored=true => rangeen (auto colors), warna sirf outline.
function TemplateThumb({ template, size, colored = false, seed = 0 }) {
  const render = useMemo(() => getRender(template), [template]);
  return (
    <Svg width={size} height={size} viewBox="0 0 400 400">
      <Rect x="0" y="0" width="400" height="400" fill="#FFFFFF" />
      {render.fills.map((pts, i) => (
        <Polygon key={i} points={pts} fill={colored ? AUTO_COLORS[(i * 3 + seed) % AUTO_COLORS.length] : '#FFFFFF'} />
      ))}
      <Path d={render.outline} fill="none" stroke="#222" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
      {render.linesD ? <Path d={render.linesD} fill="none" stroke="#222" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" /> : null}
    </Svg>
  );
}

export default memo(TemplateThumb);
