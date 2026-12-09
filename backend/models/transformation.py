def transform_benches(overpass_data):
    benches = []

    for element in overpass_data["elements"]:
        tags = element.get("tags", {})

        if tags.get("amenity") == "bench":

            coordinates = element.get("center", element)

            backrest = tags.get("backrest")
            seats = tags.get("seats")

            benches.append({
                "bench_id": f"{element['type']}/{element['id']}",
                "type": tags["amenity"],
                "name": tags.get("name"),
                "latitude": coordinates["lat"],
                "longitude": coordinates["lon"],
                "backrest": {"yes": True, "no": False}.get(backrest),
                "material": tags.get("material"),
                "seats": int(seats) if seats and seats.isdecimal() else None
            })

    return benches