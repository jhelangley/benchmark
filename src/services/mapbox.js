import 'dotenv/config'

const TOKEN = process.env.EXPO_PUBLIC_MAPBOX_TOKEN
console.log(TOKEN)

// checking distance from user to bench using mapbox directions API

export async function walkingDistance(from, to) {
    const url = `https://api.mapbox.com/directions/v5/mapbox/walking/$`+`{from.longitude},${from.latitude};,${to.longitude},${to.latitude}`+`?overview=false&access_token=${TOKEN}`;

    const res = await fetch(url)
    const data = await res.json()
    const route = data.routes?.[0]

return route && {
    metres: Math.round(route.distance), //nearest whole metre
    minutes: Math.round(route.duration/60)} //nearest whole min
}

// async function testWalkingDistance() {
//     const from = {
//         latitude: 51.590,
//         longitude: -0.047
//     }
//     const to = {
//         latitude: 51.595,
//         longitude: -0.055
//     }

//     const result = await walkingDistance(from, to)
//     console.log(result)
// }
// testWalkingDistance()

export async function getUserToBenchDistance (userLocation, benches){
    const results = await Promise.all(
        benches.map(async(bench)=> {
            const distance = await walkingDistance(
            userLocation,
        {
            latitude: Number(bench.latitude),
            longitude: Number(bench.longitude)
        })
    return {
        ...bench,
        ...distance
    }
    })
)

return results
    .filter(bench => bench.metres !== undefined)
    .sort((a,b) => a. metres - b.metres);
}