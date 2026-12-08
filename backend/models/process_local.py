import json 
from pathlib import Path
from haversine import haversine, Unit

def fetch_places(latitude, longitude, radius):

    path = Path(__file__).parent.parent / 'data' / 'places.json'
    



    with open(path, 'r') as file:
        data = json.load(file)

    user_location = (latitude, longitude)
    filtered_places = []

    for place in data:
        place_location = (place['latitude'], place['longitude'])
        distance = haversine(user_location, place_location, unit=Unit.METERS)

        if distance <= radius:
            filtered_places.append(place)

    return filtered_places

    print(type(filtered_places))
    print(filtered_places.keys())
    #print(filtered_places['elements'][0])
