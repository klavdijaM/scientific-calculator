from contextlib import closing 
from database.database import get_connection

def save_calculation(expression: str, result: float):
    with closing(get_connection()) as connection:
        with connection:
            connection.execute(
                """
                INSERT INTO calculation_history (expression, result)
                VALUES (?, ?)
                """,
                (expression, result)

            )

def get_calculation_history():
    with closing(get_connection()) as connection:
        rows = connection.execute(
            """
            SELECT id, expression, result
            FROM calculation_history
            ORDER BY id DESC
            """
        ).fetchall()
        
        return [dict(row) for row in rows]

def delete_calculation_history():
    with closing(get_connection()) as connection:  
        with connection:
            connection.execute("DELETE FROM calculation_history")  
        
        