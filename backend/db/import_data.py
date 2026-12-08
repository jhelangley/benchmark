import json
from pathlib import Path 
from connect_db import get_connection

file_path = Path(__file__).parent.parent / "data" / "places.json"

with open(file_path, 'r') as file:
    data = json.load(file)


#print(type(data))
#print(len(data))
#print(data[0])

benches = []
cafes = []
drinking_water = []
toilets = []

for place in data:

    if place["type"] == "bench":
        benches.append(place)

    elif place["type"] == "cafe":
        cafes.append(place)

    elif place["type"] == "drinking_water":
        drinking_water.append(place)

    elif place["type"] == "toilets":
        toilets.append(place)

#print("Benches:", len(benches))
#print("Cafes:", len(cafes))
#print("Drinking water:", len(drinking_water))
#print("Toilets:", len(toilets))

# print("Benches:", len(benches))
# print("Cafes:", len(cafes))
# print("Drinking water:", len(drinking_water))
# print("Toilets:", len(toilets))

# print("Total:", len(data))

# print("Distributed:", 
#       len(benches) + len(cafes) +
#       len(drinking_water) + len(toilets))


with get_connection() as conn:
    with conn.cursor() as cursor:

        # Import benches
        for bench in benches:
            cursor.execute(
                """
                INSERT INTO bench (
                    bench_id,
                    type,
                    name,
                    latitude,
                    longitude,
                    backrest,
                    material,
                    seats
                )
                VALUES (%s, %s, %s, %s, %s, %s, %s, %s)
                ON CONFLICT (bench_id) DO NOTHING
                """,
                (
                    bench["id"],
                    bench["type"],
                    bench["name"],
                    bench["latitude"],
                    bench["longitude"],
                    bench["backrest"],
                    bench["material"],
                    bench["seats"]
                )
            )

        # Import cafes
        for cafe in cafes:
            cursor.execute(
                """
                INSERT INTO cafe (
                    cafe_id,
                    type,
                    name,
                    latitude,
                    longitude
                )
                VALUES (%s, %s, %s, %s, %s)
                ON CONFLICT (cafe_id) DO NOTHING
                """,
                (
                    cafe["id"],
                    cafe["type"],
                    cafe["name"],
                    cafe["latitude"],
                    cafe["longitude"]
                )
            )

        # Import drinking water
        for water in drinking_water:
            cursor.execute(
                """
                INSERT INTO drinking_water (
                    drinking_water_id,
                    type,
                    name,
                    latitude,
                    longitude
                )
                VALUES (%s, %s, %s, %s, %s)
                ON CONFLICT (drinking_water_id) DO NOTHING
                """,
                (
                    water["id"],
                    water["type"],
                    water["name"],
                    water["latitude"],
                    water["longitude"]
                )
            )

        # Import toilets
        for toilet in toilets:
            cursor.execute(
                """
                INSERT INTO toilet (
                    toilet_id,
                    type,
                    name,
                    latitude,
                    longitude
                )
                VALUES (%s, %s, %s, %s, %s)
                ON CONFLICT (toilet_id) DO NOTHING
                """,
                (
                    toilet["id"],
                    toilet["type"],
                    toilet["name"],
                    toilet["latitude"],
                    toilet["longitude"]
                )
            )

print("Benches imported successfully.")
print("Cafes imported successfully.")
print("Drinking water imported successfully.")
print("Toilets imported successfully.")
print("All data imported successfully.")
