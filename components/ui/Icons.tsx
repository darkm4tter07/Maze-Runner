import Svg, { Path, Circle, Rect, Line } from 'react-native-svg';

const MazeLogo = () => (
  <Svg width="56" height="56" viewBox="0 0 56 56">
    <Rect x="1" y="1" width="54" height="54" rx="10" fill="none" stroke="#333" strokeWidth="1.5"/>
    <Path d="M8 8h12M8 8v12M20 8v8M20 16h8M28 8v8M28 16h12M40 8v20M40 28h-12M28 28v12M28 40h-8M20 32v8M20 40h-12M8 28v12M8 20h12" fill="none" stroke="#444" strokeWidth="1.5" strokeLinecap="round"/>
    <Circle cx="10" cy="10" r="3" fill="#ffffff"/>
    <Circle cx="46" cy="46" r="3" fill="#ef4444"/>
  </Svg>
);

const PlayIcon = () => (
  <Svg width="18" height="18" viewBox="0 0 24 24">
    <Path d="M5 3l14 9-14 9V3z" fill="#080808"/>
  </Svg>
);

const DifficultyIcon = ({ color }: { color: string }) => (
  <Svg width="18" height="18" viewBox="0 0 24 24">
    <Rect x="2" y="14" width="4" height="8" rx="1" fill={color}/>
    <Rect x="10" y="8" width="4" height="14" rx="1" fill={color}/>
    <Rect x="18" y="2" width="4" height="20" rx="1" fill={color}/>
  </Svg>
);

const SettingsIcon = ({ color }: { color: string }) => (
  <Svg width="18" height="18" viewBox="0 0 24 24" fill="none">
    <Circle cx="12" cy="12" r="3" stroke={color} strokeWidth="2"/>
    <Path d="M12 2v3M12 19v3M4.22 4.22l2.12 2.12M17.66 17.66l2.12 2.12M2 12h3M19 12h3M4.22 19.78l2.12-2.12M17.66 6.34l2.12-2.12" stroke={color} strokeWidth="2" strokeLinecap="round"/>
  </Svg>
);

const TrophyIcon = ({ color }: { color: string }) => (
  <Svg width="18" height="18" viewBox="0 0 24 24" fill="none">
    <Path d="M8 21h8M12 17v4M6 3H3v4a3 3 0 003 3M18 3h3v4a3 3 0 01-3 3" stroke={color} strokeWidth="2" strokeLinecap="round"/>
    <Path d="M6 3h12v8a6 6 0 01-12 0V3z" stroke={color} strokeWidth="2"/>
  </Svg>
);

export { MazeLogo, PlayIcon, DifficultyIcon, SettingsIcon, TrophyIcon };