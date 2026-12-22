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