from fastapi import APIRouter
from fastapi import HTTPException

from api.schemas import CalculationRequest, CalculationResponse, CalculationHistoryEntry
from services.calculator_service import calculate_expression
from services.history_service import add_calculation_to_history, retrieve_calculation_history, clear_calculation_history

router = APIRouter()

@router.get("/hello")
def hello():
    return {"message": "Hello from fastAPI"}

@router.get("/history", response_model=list[CalculationHistoryEntry])
def get_history():
    return retrieve_calculation_history()

@router.post("/calculate", response_model=CalculationResponse)
def calculate(request: CalculationRequest) -> CalculationResponse:

    try:
        if request.expression.strip() == "":
            raise HTTPException(
                status_code=400,
                detail="Expression cannot be empty."
            )

        result = calculate_expression(request.expression)
        
        add_calculation_to_history(request.expression, result)

        return CalculationResponse(result=result)

    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))

    except ZeroDivisionError:
        raise HTTPException(status_code=400, detail="Division by zero is not allowed.")

@router.delete("/history", status_code=204)
def delete_history():
    clear_calculation_history()