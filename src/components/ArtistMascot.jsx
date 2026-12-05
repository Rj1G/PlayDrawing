import React from 'react';
import Svg, { Circle, Ellipse, Rect, Path, G } from 'react-native-svg';

// Friendly cartoon artist (original illustration).
export default function ArtistMascot({ size = 170 }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 200 200">
      <Rect x="58" y="128" width="84" height="62" rx="26" fill="#7C4DFF" />
      <Rect x="86" y="128" width="28" height="18" rx="6" fill="#fff" opacity="0.9" />
      <Circle cx="100" cy="88" r="46" fill="#FFD9B3" stroke="#2B2250" strokeWidth="4" />
      <Path d="M58 80 Q60 48 100 44 Q140 48 142 80 Q120 62 100 62 Q80 62 58 80Z" fill="#6D4C41" stroke="#2B2250" strokeWidth="4" strokeLinejoin="round" />
      <Ellipse cx="108" cy="44" rx="46" ry="16" fill="#FF6FB5" stroke="#2B2250" strokeWidth="4" />
      <Circle cx="108" cy="26" r="7" fill="#FF6FB5" stroke="#2B2250" strokeWidth="4" />
      <Circle cx="84" cy="92" r="6" fill="#2B2250" />
      <Circle cx="116" cy="92" r="6" fill="#2B2250" />
      <Circle cx="86" cy="90" r="2" fill="#fff" />
      <Circle cx="118" cy="90" r="2" fill="#fff" />
      <Circle cx="72" cy="106" r="7" fill="#FF8FB8" opacity="0.7" />
      <Circle cx="128" cy="106" r="7" fill="#FF8FB8" opacity="0.7" />
      <Path d="M88 108 Q100 122 112 108" fill="none" stroke="#2B2250" strokeWidth="4" strokeLinecap="round" />
      <G rotation="25" origin="160, 140">
        <Ellipse cx="160" cy="146" rx="30" ry="24" fill="#FFD23F" stroke="#2B2250" strokeWidth="4" />
        <Circle cx="148" cy="138" r="5" fill="#E53935" />
        <Circle cx="162" cy="132" r="5" fill="#1E88E5" />
        <Circle cx="174" cy="144" r="5" fill="#43A047" />
        <Circle cx="152" cy="154" r="5" fill="#7C4DFF" />
      </G>
      <Path d="M30 170 L62 140" stroke="#8D6E63" strokeWidth="8" strokeLinecap="round" />
      <Path d="M24 178 L32 168" stroke="#FF6FB5" strokeWidth="10" strokeLinecap="round" />
    </Svg>
  );
}
