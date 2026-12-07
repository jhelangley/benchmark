const apiKey = process.env.EXPO_PUBLIC_SHADOWMAP_API_KEY

export const getRealtimeShade = async (longitude, latitude) => {
    const timestamp = Math.floor(Date.now() / 1000)
    const response = await fetch(`https://api.shadowmap.org/v1/point?lat=${latitude}}&lng=${longitude}&timestamp=${timestamp}`, {
        headers: {
          Authorization: `Bearer ${apiKey}`
        }
      })

    if (!response.ok) {
        throw new Error("Error: " + response.status)
    }

    const data = await response.json();

    if (!data.sunPosition.isAboveHorizon) {
        return "night";
    }
    
    return data.status.isInDirectSunlight ? "sunny" : "shaded"
}