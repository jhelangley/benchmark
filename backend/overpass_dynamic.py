import requests

def fetch_places(latitude, longitude, radius):

    url = 'https://overpass.private.coffee/api/interpreter'

    query = f"""
    [out:json][timeout:120];

    nwr["amenity"="bench"]
    (around:{radius},{latitude},{longitude});

    out center;
    """
    headers = {
    "User-Agent": "Benchmark/0.1 (educational project)"
}
    
    response = requests.get(url, params={'data': query}, headers=headers, timeout = 120)

    
    print(response.status_code)
    print(response.text)

    response.raise_for_status()

    data = response.json()
    print(data)
    return  data

if __name__ == '__main__':
    fetch_places(51.5074, -0.1278, 500)


                                                            