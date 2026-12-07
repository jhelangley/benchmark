import Svg, { Path, SvgProps } from "react-native-svg";

export default function MixedSunIcon(props: SvgProps) {
  return (
    <Svg
      width={24}
      height={24}
      viewBox="0 0 24 24"
      fill="none"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      stroke={props.stroke ?? "black"}
      {...props}
    >
      <Path d="M9 11 A3 3 0 1 1 11.12 5.88" />

      <Path d="M9 2v1 M3.5 2.5l1.4 1.4 M2 8h1.5 M3.5 13.5l1.4-1.4" />

      <Path d="M9 9L15.5 3.5L22 9V22H9Z M9 9H22" />
    </Svg>
  );
}
