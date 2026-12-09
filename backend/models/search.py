from backend.db.connect_db import get_connection
from psycopg.rows import dict_row


def save_search(account_id, latitude, longitude, radius):
    with get_connection() as conn:
        with conn.cursor(row_factory=dict_row) as cursor:
            cursor.execute("""
                INSERT INTO search (
                    account_id,
                    latitude,
                    longitude,
                    radius
                )
                VALUES (%s, %s, %s, %s)
                RETURNING search_id;
            """, (
                account_id,
                latitude,
                longitude,
                radius
            ))

            return cursor.fetchone()