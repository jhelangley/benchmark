from backend.db.connect_db import get_connection

def register(email, password):

    with get_connection() as conn:
        with conn.cursor() as cursor:

            cursor.execute("""
                INSERT INTO account (email, password)
                VALUES (%s, %s)
                RETURNING account_id;
            """, (email, password))

            account_id = cursor.fetchone()[0]

            conn.commit()

    return {
        "account_id": account_id,
        "email": email,
        "message": "Account created successfully"
    }