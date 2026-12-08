from backend.db.connect_db import get_connection
from psycopg.rows import dict_row


def login(email, password):
    with get_connection() as conn:
        with conn.cursor(row_factory=dict_row) as cursor:

            cursor.execute("""
                SELECT account_id, email
                FROM account
                WHERE email = %s AND password = %s;
            """, (email, password))

            return cursor.fetchone()