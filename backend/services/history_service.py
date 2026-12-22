from database.repository import save_calculation

def add_calculation_to_history(expression: str, result: float):
    save_calculation(expression, result)