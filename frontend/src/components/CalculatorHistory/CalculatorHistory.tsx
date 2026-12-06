import type { CalculationHistoryEntry } from "../../types/calculator";

type CalculatorHistoryProps = {
    history: CalculationHistoryEntry[];
};

function CalculatorHistory({ history }: CalculatorHistoryProps) {
    return (
        <section className="calculator-history">
            <h2>History</h2>

            {history.length === 0 ? (
                <p>No calculations yet.</p>
            ) : (
                <ul className="calculator-history-list">
                    {history.map((entry, index) => (
                        <li key={index} className="calculator-history-entry">
                            <span>{entry.expression}</span>
                            <span> = {entry.result}</span>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
}

export default CalculatorHistory;
