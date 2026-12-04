export type CalculationRequest = {
    expression: string;
};

export type CalculationResponse = {
    result: number;
};

export type CalculationHistoryEntry = {
    expression: string;
    result: number;
};