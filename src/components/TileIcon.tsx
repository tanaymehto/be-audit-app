import type { ReactNode } from 'react';
import Svg, { Circle, Ellipse, G, Path, Rect, Text as SvgText } from 'react-native-svg';

const N = '#0B3C86';
const O = '#F7931E';

const person = (x: number, y: number, s: number, tie: string) => (
  <G transform={`translate(${x} ${y}) scale(${s})`}>
    <Circle cx={0} cy={-13} r={7.5} fill={N} />
    <Path d="M-14 14 C-14 2 -9 -3 0 -3 C9 -3 14 2 14 14 Z" fill={N} />
    <Path d="M-4.5 -3 L0 6 L4.5 -3 Z" fill="#fff" />
    <Path d="M-1.6 -2 L1.6 -2 L2.4 9 L0 12 L-2.4 9 Z" fill={tie} />
  </G>
);

const icons = {
  welcome: (
    <>
      <Circle cx={32} cy={31} r={30} fill="#BBDDFB" />
      <Path d="M10 60 C10 44 19 39 32 39 C45 39 54 44 54 60 Z" fill="#0B2F6E" />
      <Path d="M24 39 L32 51 L40 39 L36 35 L28 35 Z" fill="#fff" />
      <Path d="M30.3 41 L33.7 41 L35 52 L32 56 L29 52 Z" fill="#1666B8" />
      <Rect x={28} y={29} width={8} height={10} rx={3} fill="#F2B58B" />
      <Ellipse cx={32} cy={21} rx={10} ry={12} fill="#FBC9A1" />
      <Path d="M21 20 C19 8 27 4 34 5 C42 5 45 11 43 20 C41 15 38 13 34 13 C28 14 24 13 21 20 Z" fill="#12264F" />
    </>
  ),
  team: (
    <>
      {person(13, 36, 0.86, '#fff')}
      {person(51, 36, 0.86, '#fff')}
      <Circle cx={32} cy={16} r={11.5} fill="#F3F1FD" />
      <Path d="M13 47 C13 30 20 23 32 23 C44 23 51 30 51 47 Z" fill="#F3F1FD" />
      {person(32, 30, 1.12, O)}
      <Path d="M-4 56 C14 43 50 43 68 56 C50 47 14 47 -4 56 Z" fill={O} />
    </>
  ),
  schedule: (
    <>
      <Rect x={6} y={10} width={44} height={42} rx={6} fill="#fff" stroke={N} strokeWidth={4} />
      <Path d="M6 16 a6 6 0 0 1 6 -6 h32 a6 6 0 0 1 6 6 v6 h-44 Z" fill={N} />
      <Path d="M17 4 v11 M39 4 v11" stroke={N} strokeWidth={5} strokeLinecap="round" />
      <Path d="M17 5 v9 M39 5 v9" stroke="#fff" strokeWidth={1.6} strokeLinecap="round" />
      {[28, 36, 44].map((y) => [13, 21, 29, 37].map((x) => <Rect key={`${x}-${y}`} x={x} y={y - 2} width={5} height={5} fill={N} />))}
      <Circle cx={49} cy={47} r={14} fill="#fff" />
      <Circle cx={49} cy={47} r={12} fill={N} />
      <Path d="M43 47.5 L47.5 52 L55.5 43" stroke="#fff" strokeWidth={3.4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  model: (
    <>
      <Path d="M12 3 h42 a3 3 0 0 1 3 3 v52 h-45 a6 6 0 0 1 -6 -6 v-43 a6 6 0 0 1 6 -6 Z" fill="#0B4A9C" />
      <Path d="M12 48 h42 v7 h-42 a3.5 3.5 0 0 1 0 -7 Z" fill="#fff" />
      <Path d="M15 51.5 h38" stroke="#B9C9DE" strokeWidth={1.2} />
      <Path d="M41 50 h8 v13 l-4 -3.5 l-4 3.5 Z" fill="#FFC21A" />
      <SvgText x={32} y={21} fontSize={11} fontWeight="bold" fill="#fff" textAnchor="middle">NBEM</SvgText>
      <SvgText x={32} y={35} fontSize={12} fontWeight="bold" fill="#FFE500" textAnchor="middle">2021</SvgText>
    </>
  ),
  report: (
    <>
      <Path d="M20 3 h32 a6 6 0 0 1 6 6 v40" stroke={N} strokeWidth={3.6} fill="none" strokeLinecap="round" />
      <Rect x={6} y={10} width={45} height={50} rx={6} fill="#fff" stroke={N} strokeWidth={4} />
      <Path d="M14 20 h20 M14 27 h13" stroke={N} strokeWidth={3.2} strokeLinecap="round" />
      <Path d="M17 52 v-8 M25.5 52 v-13 M34 52 v-17 M42.5 52 v-24" stroke="#1668C4" strokeWidth={5.4} />
    </>
  ),
  shakti: (
    <>
      <Path d="M12 4 h30 l12 12 v40 a4 4 0 0 1 -4 4 h-38 a4 4 0 0 1 -4 -4 v-48 a4 4 0 0 1 4 -4 Z" fill="#fff" stroke={N} strokeWidth={4} strokeLinejoin="round" />
      <Path d="M16 15 h18 M16 23 h14 M16 31 h10 M16 39 h9 M16 47 h11" stroke={N} strokeWidth={3} strokeLinecap="round" />
      <Path d="M43 18 L29 38 H38 L33 55 L50 32 H40.5 Z" fill={O} stroke="#fff" strokeWidth={2} strokeLinejoin="round" />
    </>
  ),
  contacts: (
    <>
      <Path d="M11 8 l8 -3 c2 -.7 3.6 .2 4.4 2 l5 11 c.8 1.8 .3 3.3 -1 4.500 l-5 4.500 c3 7 8 12 15 15 l4.500 -5 c1.200 -1.300 2.700 -1.800 4.500 -1 l11 5 c1.800 .8 2.700 2.400 2 4.400 l-3 8 c-1 3 -3.400 4.600 -6.400 4.600 C26 58 6 38 6 14.400 c0 -3 1.700 -5.400 5 -6.400 Z" fill={N} />
      <Path d="M36 23 a9 9 0 0 1 7 8 M37 14 a18 18 0 0 1 15 17 M38 5 a27 27 0 0 1 23 26" stroke={N} strokeWidth={4} fill="none" strokeLinecap="round" />
    </>
  ),
  site: (
    <>
      <Path d="M8 32 L24 27 L22 60 L0 62 Z" fill="#5BC236" />
      <Path d="M24 27 L42 32 L44 62 L22 60 Z" fill="#8ADB57" />
      <Path d="M42 32 L57 27 L65 59 L44 62 Z" fill="#3FA7F0" />
      <Path d="M3 53 C18 46 28 56 44 46 S58 42 61 43" stroke="#FFD23F" strokeWidth={4} fill="none" />
      <Path d="M32 52 C24 40 16 31 16 19 a16 16 0 0 1 32 0 C48 31 40 40 32 52 Z" fill="#EE3E2C" />
      <Circle cx={32} cy={19} r={6.5} fill="#fff" />
    </>
  ),
  places: (
    <>
      <Path d="M-6 56 L10 26 L19 33 L33 8 L46 30 L54 24 L70 56 Z" fill="#54B848" />
      <Path d="M33 8 L46 30 L54 24 L70 56 H40 Z" fill="#2F9A3D" />
      <Path d="M17 34 h6 l3 -5 h13 l3 5 h6 a4 4 0 0 1 4 4 v18 a4 4 0 0 1 -4 4 h-31 a4 4 0 0 1 -4 -4 v-18 a4 4 0 0 1 4 -4 Z" fill="#0F55A8" stroke="#fff" strokeWidth={2.4} />
      <Circle cx={32.500} cy={46.500} r={9} fill="#fff" />
      <Circle cx={32.500} cy={46.500} r={5.600} fill="#0F55A8" />
    </>
  ),
  about: (
    <>
      <Circle cx={32} cy={32} r={32} fill={N} />
      <G fill="#fff">
        <Circle cx={16} cy={27} r={5} />
        <Path d="M7 44 c0 -7 3 -10.500 9 -10.500 c3 0 5 1 6 2.500 c-2 2 -3 5 -3 8 Z" />
        <Circle cx={48} cy={27} r={5} />
        <Path d="M57 44 c0 -7 -3 -10.500 -9 -10.500 c-3 0 -5 1 -6 2.500 c2 2 3 5 3 8 Z" />
        <Circle cx={32} cy={23} r={7} />
        <Path d="M20.500 48 c0 -10 4 -15 11.500 -15 s11.500 5 11.500 15 Z" />
      </G>
    </>
  ),
} satisfies Record<string, ReactNode>;

export type TileIconName = keyof typeof icons;

export function TileIcon({ name, size }: { name: TileIconName; size: number }) {
  return (
    <Svg width={size} height={size} viewBox="-6 0 76 64" accessibilityElementsHidden importantForAccessibility="no">
      {icons[name]}
    </Svg>
  );
}
