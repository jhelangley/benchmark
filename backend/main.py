from fastapi import FastAPI, HTTPException, Query


from backend.models.process_local import fetch_places as fetch_local
from backend.models.overpass_dynamic import fetch_places as fetch_dynamic


app = FastAPI()

MODE = "local"  # Change to "dynamic" for dynamic mode

@app.get('/places')

def get_places(
    latitude: float,
    longitude: float,
    radius: float

):

    if MODE == 'local':
        data = fetch_local(
            latitude,
            longitude,
            radius
        )
    elif MODE == 'dynamic':
        data = fetch_dynamic(
            latitude,
            longitude,
            radius
        )
    return data