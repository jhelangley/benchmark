from backend.db.connect_db import get_connection


def add_favorite(account_id, bench_id, bench_name):

    with get_connection() as conn:
        with conn.cursor() as cursor:

            cursor.execute("""
                INSERT INTO favorite (account_id, bench_id, bench_name)
                VALUES (%s, %s, %s)
                RETURNING favorite_id;
            """, (account_id, bench_id, bench_name))

            favorite_id = cursor.fetchone()[0]

            conn.commit()

    return {
        "favorite_id": favorite_id,
        "account_id": account_id,
        "bench_id": bench_id,
        "bench_name": bench_name
    }


def get_favorites(account_id):

    with get_connection() as conn:
        with conn.cursor() as cursor:

            cursor.execute("""
                SELECT favorite_id, account_id, bench_id, bench_name, created_at
                FROM favorite
                WHERE account_id = %s;
            """, (account_id,))

            rows = cursor.fetchall()

    favorites = []

    for row in rows:
        favorites.append({
            "favorite_id": row[0],
            "account_id": row[1],
            "bench_id": row[2],
            "bench_name": row[3],
            "created_at": row[4]
            })

    return favorites


def remove_favorite(account_id, bench_id):

    with get_connection() as conn:
        with conn.cursor() as cursor:

            cursor.execute("""
                DELETE FROM favorite
                WHERE account_id = %s AND bench_id = %s
                RETURNING favorite_id, account_id, bench_id, bench_name, created_at;
            """, (account_id, bench_id))

            rows = cursor.fetchall()

            conn.commit()

    favorites = []

    for row in rows:
        favorites.append({
            "favorite_id": row[0],
            "account_id": row[1],
            "bench_id": row[2],
            "bench_name": row[3],
            "created_at": row[4]
        })

    return favorites