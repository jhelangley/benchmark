import { View, Text, FlatList } from "react-native"
import { getSunlightPredictions, getSunlightStatus } from "@/services/sunLookup"
import ShadePrediction from "./ShadePrediction";

export default function BenchCard({bench, time}) {
    const sunlightStatus = getSunlightStatus(bench.properties['@id'], time);

  return (
    <View>
        
        <Text>{time.toISOString()}</Text>
        <Text>Longitude: {bench.geometry.coordinates[0]}</Text>
        <Text>Latitude: {bench.geometry.coordinates[1]}</Text>


        
        
        

        <ShadePrediction benchId={bench.properties['@id']} time={time}/>
        <Text>This bench is likely to be <Text style={{fontWeight: "bold"}}>{sunlightStatus === 'sunny' ? 'in the sun' : 'in the shade'}</Text> at this time of day.</Text>
        <Text>This bench <Text style={{fontWeight: "bold"}}>{bench.properties.backrest === 'yes' ? 'does' : 'does not'}</Text> have a backrest.</Text>
    </View>
  )
}
