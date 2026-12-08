from backend.db.connect_db import get_connection


def add_meditation(account_id, bench_id, time_spent):

    coins_earned = time_spent // 10

    with get_connection() as conn:
        with conn.cursor() as cursor:

            cursor.execute("""
                INSERT INTO meditation
                (account_id, bench_id, time_spent, coins_earned)
                VALUES (%s, %s, %s, %s)
                RETURNING meditation_id;
            """, (account_id, bench_id, time_spent, coins_earned))

            meditation_id = cursor.fetchone()[0]

            conn.commit()

    return {
        "meditation_id": meditation_id,
        "account_id": account_id,
        "bench_id": bench_id,
        "time_spent": time_spent,
        "coins_earned": coins_earned
    }


def get_meditation_stats(account_id):

    with get_connection() as conn:
        with conn.cursor() as cursor:

            cursor.execute("""
                SELECT SUM(time_spent),
                       SUM(coins_earned)
                FROM meditation
                WHERE account_id = %s;
            """, (account_id,))

            result = cursor.fetchone()

    return {
        "total_time_spent": result[0],
        "total_coins_earned": result[1]
    }