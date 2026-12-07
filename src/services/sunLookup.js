import shadeData from '../../data/SHADE_DATA_WIDE.json';


const roundTimestampTo15 = date => {
    const ms = 1000 * 60 * 15;
    const rounded = new Date(Math.round(date.getTime() / ms) * ms)
    return rounded;
}

// returns sun/shade status for specific rounded time on given date
export const getSunlightStatus = (benchId, date) => { 
    const rounded = roundTimestampTo15(date).toISOString().slice(0, 16);
    const status = shadeData[benchId]?.[rounded] ?? 'unknown';
    return status;
}

// returns an array of sun/shade status at all times for given date
export const getSunlightPredictions = (benchId, date) => {
    const dateNoTime = date.toISOString().slice(0, 10)
    const allPredictions = shadeData[benchId] ?? {};
    const dailyPredictions = Object.entries(allPredictions).filter(([timestamp, status]) => timestamp.startsWith(dateNoTime));
    return dailyPredictions;
}