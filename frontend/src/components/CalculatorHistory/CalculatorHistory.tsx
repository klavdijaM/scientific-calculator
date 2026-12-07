import type { CalculationHistoryEntry } from "../../types/calculator";

type CalculatorHistoryProps = {
    history: CalculationHistoryEntry[];
    onSelect: (expression: string) => void;
};

function CalculatorHistory({ history, onSelect }: CalculatorHistoryProps) {
    return (
        <section className="calculator-history">
            <h2>History</h2>

            {history.length === 0 ? (
                <p>No calculations yet.</p>
            ) : (
                <ul className="calculator-history-list">
                    {history.map((entry) => (
                        <li key={entry.id} className="calculator-history-entry">
                            <button type="button" onClick={() => onSelect(entry.expression)}>
                                <span>{entry.expression}</span>
                                <span> = {entry.result}</span>
                            </button>

                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
}

export default CalculatorHistory;
