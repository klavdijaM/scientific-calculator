from database.repository import save_calculation, get_calculation_history, delete_calculation_history

def add_calculation_to_history(expression: str, result: float):
    save_calculation(expression, result)
    
def retrieve_calculation_history():
    return get_calculation_history()
    
def clear_calculation_history():
    delete_calculation_history()