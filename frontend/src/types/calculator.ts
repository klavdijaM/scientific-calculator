export type CalculationRequest = {
    expression: string;
};

export type CalculationResponse = {
    result: number;
};

export type CalculationHistoryEntry = {
    id: string;
    expression: string;
    result: number;
};