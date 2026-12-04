from pathlib import Path
from connect_db import get_connection

schema_path = Path(__file__).parent / "schema.sql"

sql = schema_path.read_text()

with get_connection() as conn:
    with conn.cursor() as cursor:
        cursor.execute(sql)

print("Database schema created successfully.")