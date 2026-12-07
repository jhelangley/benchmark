import { getSunlightStatus, getSunlightPredictions } from '../../src/services/sunLookup'

describe ('get sun status', () => {
  test('get unknown for mock data', () => {
    const date = new Date ('2026-11-07T09:00')
    const result = getSunlightStatus('123', date)
    expect(result).toEqual('unknown');
  });
    test('get sunny or shaded for real data', () => {
    const date = new Date ('2026-12-11T09:00')
    const result = getSunlightStatus('node/6877583859', date)
    expect(['sunny', 'shaded']).toContain(result);
  });
})

describe('get predictions', () => {
    test('get array of sun and shade status at all times for a date', () => {
        const date = new Date ('2026-12-11T09:00')
        const result = getSunlightPredictions('node/6877583859', date)
        expect(result).toContainEqual(["2026-12-11T09:00", "sunny"])
        expect(result).toContainEqual(["2026-12-11T09:15", "sunny"])
    })
})


// returns an array of sun/shade status at all times for given date
// export const getSunlightPredictions = (benchId, date) => {
//     const dateNoTime = date.toISOString().slice(0, 10)
//     const allPredictions = shadeData[benchId] ?? {};
//     const dailyPredictions = Object.entries(allPredictions).filter(([timestamp, status]) => timestamp.startsWith(dateNoTime));
//     return dailyPredictions;
// }