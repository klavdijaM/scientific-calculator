import { useEffect, useState, useEffectEvent, useRef } from "react";
import { calculateExpression, fetchCalculationHistory, clearCalculationHistory } from "../../services/calculatorService";
import CalculatorDisplay from "../CalculatorDisplay/CalculatorDisplay";
import CalculatorKeypad from "../CalculatorKeypad/CalculatorKeypad";
import type { CalculationHistoryEntry } from "../../types/calculator";
import CalculatorHistory from "../CalculatorHistory/CalculatorHistory";

function Calculator() {
    const [expression, setExpression] = useState("");
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [showLoading, setShowLoading] = useState(false);
    const isCalculatingRef = useRef(false);
    const [history, setHistory] = useState<CalculationHistoryEntry[]>([]);

    useEffect(() => {
        async function loadHistory() {
            try {
                const savedHistory = await fetchCalculationHistory();
                setHistory(savedHistory);
            } catch (error) {
                console.error("Failed to load calculation history:", error);
            }
        }

        void loadHistory();

    }, [])

    function handleButtonClick(value: string) {
        if (isCalculatingRef.current) {
            return;
        }

        setExpression(oldExpression => oldExpression + value);
        setError("");
    }

    function handleClear() {
        if (isCalculatingRef.current) {
            return;
        }

        setExpression("");
        setError("");
    }

    function handleBackspace() {
        if (isCalculatingRef.current) {
            return;
        }

        setExpression(oldExpression => oldExpression.slice(0, -1));
        setError("");
    }

    const onKeyDown = useEffectEvent((event: KeyboardEvent) => {
        const key = event.key;

        if ("0123456789+-*/.()^".includes(key) && key.length == 1) {
            handleButtonClick(key);
        } else if (key == "Backspace") {
            event.preventDefault();
            handleBackspace();
        } else if (key == "Escape") {
            event.preventDefault();
            handleClear();
        } else if (key == "Enter") {
            event.preventDefault();
            handleCalculate();
        }
    });

    useEffect(() => {
        function handleKeyDown(event: KeyboardEvent) {
            onKeyDown(event);
        }

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };

    }, []);

    async function handleCalculate() {
        if (isCalculatingRef.current) {
            return;
        }

        if (expression.trim() === "") {
            return;
        }

        isCalculatingRef.current = true;
        setIsLoading(true);
        setShowLoading(false);

        const loadingTimer = setTimeout(() => {
            setShowLoading(true);
        }, 500);

        try {
            setError("");


            const result = await calculateExpression(expression);

            setExpression(String(result));

            try {
                const savedHistory = await fetchCalculationHistory();
                setHistory(savedHistory);
            } catch (historyError) {
                console.error("Failed to refresh calculation history:", historyError);
            }


        } catch (error) {
            if (error instanceof Error) {
                setError(error.message);
            } else {
                setError("An unexpected error occurred.");
            }


        } finally {
            clearTimeout(loadingTimer);
            setIsLoading(false);
            setShowLoading(false);
            isCalculatingRef.current = false;
        }

    }

    function handleHistorySelect(selectedExpression: string) {
        if (isCalculatingRef.current) return;

        setExpression(selectedExpression);
        setError("");
    }

    async function handleClearHistory() {
        try {
            await clearCalculationHistory();
            setHistory([]);
        } catch (error) {
            console.error("Failed to clear calculation history", error);
        }
    }

    return (
        <div>
            <h1>Scientific Calculator</h1>

            <CalculatorDisplay
                expression={expression}
                error={error}
                showLoading={showLoading}
            />

            <CalculatorKeypad
                onInput={handleButtonClick}
                onClear={handleClear}
                onBackspace={handleBackspace}
                onCalculate={handleCalculate}
                isLoading={isLoading}
            />

            <CalculatorHistory
                history={history}
                onSelect={handleHistorySelect}
                onClear={handleClearHistory}
            />


        </div>

    );
}

export default Calculator;
