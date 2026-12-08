import json
from pathlib import Path 
from connect_db import get_connection

file_path = Path(__file__).parent.parent / "data" / "TEST_bench_shade.json"

with open(file_path, 'r') as file:
    shade = json.load(file)

# print(type(shade))
# print(len(shade))
# print(shade.keys())
# print(shade['node/6877583859'])

shade_records = []

for bench_id in shade:

    times = shade[bench_id]

    for day_time in times:

        state = times[day_time]

        shade_records.append({
            "bench_id": bench_id,
            "day_time": day_time,
            "state": state
        })

# # Check the number of records
# print("Benches:", len(shade))
# print("Shade records:", len(shade_records))

# with get_connection() as conn:
#     with conn.cursor() as cursor:

#         for row in shade_records:
#             cursor.execute(
#                 """
#                 INSERT INTO shade (
#                     bench_id,
#                     day_time,
#                     shade
#                 )
#                 VALUES (%s, %s, %s)
#                 ON CONFLICT (bench_id, day_time) DO NOTHING
#                 """,
#                 (
#                     row["bench_id"],
#                     row["day_time"],
#                     row["state"]
#                 )
#             )

# print("Shade data imported successfully.")


rows = []

for record in shade_records:
    rows.append((
        record["bench_id"],
        record["day_time"],
        record["state"]
    ))

batch_size = 500

with get_connection() as conn:
    with conn.cursor() as cursor:

        for i in range(0, len(rows), batch_size):

            batch = rows[i:i + batch_size]

            cursor.executemany(
                """
                INSERT INTO shade (
                    bench_id,
                    day_time,
                    shade
                )
                VALUES (%s, %s, %s)
                ON CONFLICT (bench_id, day_time) DO NOTHING
                """,
                batch
            )

            conn.commit()

            print("Processed:", i + len(batch), "/", len(rows))

print("Shade data imported successfully.")