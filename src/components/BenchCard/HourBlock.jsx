import { View, Text, StyleSheet,  } from "react-native"
import SunIcon from "./icons/SunIcon";
import ShadeIcon from "./icons/ShadeIcon";
import MixedSunIcon from "./icons/MixedIcon";
import MoonIcon from "./icons/MoonIcon";
import UnknownIcon from "./icons/UnknownIcon";

export default function HourBlock({hour, statuses}) {
  const colours = {
    'sunny': "#f59e0b",
    'shaded': "#64748b",
    'night': "black",
    'unknown': "#a3a3a3"
  }

  const icons = {
    sunny: SunIcon,
    shaded: ShadeIcon,
    mixed: MixedSunIcon,
    night: MoonIcon,
    unknown: UnknownIcon,
  };

  const getHourStatus = () => {
    if (statuses.length === 0) return "unknown";

    if (statuses.every(status => status === "sunny")) return "sunny";
    if (statuses.every(status => status === "shaded")) return "shaded";
    if (statuses.every(status => status === "night")) return "night";
  
    if (
      statuses.some(status => status === "sunny") &&
      statuses.some(status => status === "shaded")
    ) return "mixed";
  
    return "unknown";
  };
    
  const Icon = icons[getHourStatus()];

  return (
    <View style={[styles.hourContainer]}>
        <Text>{hour}</Text>
        {/*<Icon width={24} height={24} />*/}
        <View style={[styles.tickContainer]}>
        {statuses.map((quarter, index) => <View key={index} style={[styles.tick, { backgroundColor: colours[quarter] }]}/>)}
        </View>
    </View>
  )
}



const styles = StyleSheet.create({
  hourContainer: {
    backgroundColor: '#c4dfb4',
    height: 70,
    width: 70,
    padding: 8,
    margin: 4,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  tickContainer: {
    flexDirection: "row",
    gap: 3,
    
  },
  tick: {
    width: 10,
    height: 30,
    borderRadius: 2,
  },
})