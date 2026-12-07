from fastapi import FastAPI, HTTPException, Query
import uvicorn
from pydantic import BaseModel


from backend.models.process_local import fetch_places as fetch_local
from backend.models.overpass_dynamic import fetch_places as fetch_dynamic


app = FastAPI()

@app.get('/')
def root():
    return 'Hello World!'





@app.get('/benches/{bench_id}')
def get_bench(bench_id: str):
    for bench in benches:
        if bench['id'] == bench_id:
            return bench
    raise HTTPException(status_code=404, detail="Bench not found")

if __name__ == "__main__":
    uvicorn.run(app, reload=True)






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