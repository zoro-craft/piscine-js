function dogYears(planetName, dogAge){
    const earthSeconds = 31557600
    const orbitalPeriods = {
        "earth" : 1,
        "mercury" : 0.2408467,
        "venus" : 0.61519726,
        "mars" : 1.8808158,
        "jupiter" : 11.862615,
        "saturn" : 29.447498,
        "uranus" : 84.016846,
        "neptune" : 164.79132
    }
    const earthYears = dogAge / earthSeconds
    const planetYears = earthYears / orbitalPeriods[planetName]
    const dogYears = planetYears * 7
    const roundedResult = Math.round(dogYears*100) / 100
    return roundedResult 
}
