import type {
    CalculationRequest,
    CalculationResponse,
    CalculationHistoryEntry
} from "../types/calculator";

export async function fetchCalculationHistory(): Promise<CalculationHistoryEntry[]>{
    const response = await fetch("http://localhost:8000/history")

    if (!response.ok) {
        throw new Error("Failed to load calculation history.");
    }

    return await response.json();
}

export async function clearCalculationHistory(): Promise<void> {
    const response = await fetch("http://localhost:8000/history", {
        method: "DELETE"
    });

    if (!response.ok) {
        throw new Error("Failed to clear calculation history.");
    }
}

export async function calculateExpression(
    expression: string
): Promise<number> {

    const request: CalculationRequest = {
        expression: expression
    };

    let response: Response;

    try {
        response = await fetch("http://localhost:8000/calculate", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(request)
        });
    } catch {
        throw new Error("Cannot connect to calculator server.");
    }

    if (response.status === 400) {
        throw new Error("Invalid Expression");
    }

    if (response.status === 422) {
        throw new Error("Invalid request data");
    }

    if (response.status === 500) {
        throw new Error("Internal server error");
    }

    if (!response.ok) {
        throw new Error("Calculation failed. Please try again.");
    }

    const data: CalculationResponse = await response.json();

    return data.result;
}
