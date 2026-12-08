import { View, Text, StyleSheet, FlatList } from "react-native"
import { getSunlightPredictions } from "@/services/sunLookup";
import HourBlock from './HourBlock'

export default function ShadePrediction({benchId, time}) {
  const dayPredictions = getSunlightPredictions(benchId, time);
  const hourlyPredictions = []
  
  for (let i = 0; i < dayPredictions.length; i += 4) {
    const hour = dayPredictions[i][0].slice(11, 13) + ':00';
    const statuses = dayPredictions.slice(i, i + 4).map(prediction => prediction[1])
    if (hour !== "17:00") hourlyPredictions.push({hour, statuses}) // temporarily removing 5pm as it only has one timestamp
  }

  if (hourlyPredictions.length === 0) return null;

  return (
    <View><Text>Today's shade prediction:</Text>
      <FlatList
        horizontal
        data={hourlyPredictions}
        keyExtractor={item => item.hour}
        renderItem={({item}) => (<HourBlock hour={item.hour} statuses={item.statuses}/>)}
        showsHorizontalScrollIndicator={false}
        style={[{padding: 8}]}
/>
       
      
    </View>
  )
}



const styles = StyleSheet.create({
    
})