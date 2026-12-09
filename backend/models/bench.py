from backend.db.connect_db import get_connection


def save_benches(benches):
    with get_connection() as conn:
        with conn.cursor() as cursor:

            for bench in benches:
                cursor.execute("""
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
                    ON CONFLICT (bench_id) DO NOTHING;
                """, (
                    bench["bench_id"],
                    bench["type"],
                    bench["name"],
                    bench["latitude"],
                    bench["longitude"],
                    bench["backrest"],
                    bench["material"],
                    bench["seats"]
                ))