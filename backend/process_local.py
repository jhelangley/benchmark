import json 
from pathlib import Path

def fetch_places():

    path = Path(__file__).parent / 'places.json'
    



    with open(path, 'r') as file:
        data = json.load(file)

    return data
