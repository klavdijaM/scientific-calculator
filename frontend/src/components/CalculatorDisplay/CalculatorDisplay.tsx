type CalculatorDisplayProps = {
    expression: string;
    error: string;
    showLoading: boolean;
};

function CalculatorDisplay({
    expression,
    error,
    showLoading
}: CalculatorDisplayProps) {
    return (
        <div className="calculator-display-container">
            <div className="calculator-display">
                {expression || "0"}
            </div>

            {showLoading && <p>Calculating...</p>}
            {error && <p>{error}</p>}
        </div>
    );
}

export default CalculatorDisplay;
