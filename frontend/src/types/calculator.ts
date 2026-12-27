export type CalculationRequest = {
    expression: string;
};

export type CalculationResponse = {
    result: number;
};

export type CalculationHistoryEntry = {
    id: number;
    expression: string;
    result: number;
};