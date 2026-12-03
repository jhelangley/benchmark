import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";

const BenchIcon = (props: SvgProps) => (
  <Svg viewBox="0 0 24 24" {...props}>
    <Path
      d="M6 9v4m12-4v4M5 17v4m14-4v4M5 9h14c.549 0 1-.451 1-1V4c0-.549-.451-1-1-1H5c-.549 0-1 .451-1 1v4c0 .549.451 1 1 1m16 5c0-.549-.451-1-1-1H4c-.549 0-1 .451-1 1v3h18z"
      fill="none"
      stroke={props.stroke ?? "white"}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

export default BenchIcon;