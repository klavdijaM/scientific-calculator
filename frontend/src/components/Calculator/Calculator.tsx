import { useEffect, useState, useEffectEvent, useRef } from "react";
import { calculateExpression } from "../../services/calculatorService";
import CalculatorButton from "../CalculatorButton/CalculatorButton";
import CalculatorDisplay from "../CalculatorDisplay/CalculatorDisplay";

function Calculator() {
    const [expression, setExpression] = useState("");
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [showLoading, setShowLoading] = useState(false);
    const isCalculatingRef = useRef(false);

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

    return (
        <div>
            <h1>Scientific Calculator</h1>

            <CalculatorDisplay
                expression={expression}
                error={error}
                showLoading={showLoading}
            />

            <div className="calculator-buttons">
                <CalculatorButton label="7" onClick={() => handleButtonClick("7")} />
                <CalculatorButton label="8" onClick={() => handleButtonClick("8")} />
                <CalculatorButton label="9" onClick={() => handleButtonClick("9")} />
                <CalculatorButton label="/" variant="operator" onClick={() => handleButtonClick("/")} />

                <CalculatorButton label="4" onClick={() => handleButtonClick("4")} />
                <CalculatorButton label="5" onClick={() => handleButtonClick("5")} />
                <CalculatorButton label="6" onClick={() => handleButtonClick("6")} />
                <CalculatorButton label="*" variant="operator" onClick={() => handleButtonClick("*")} />

                <CalculatorButton label="1" onClick={() => handleButtonClick("1")} />
                <CalculatorButton label="2" onClick={() => handleButtonClick("2")} />
                <CalculatorButton label="3" onClick={() => handleButtonClick("3")} />
                <CalculatorButton label="-" variant="operator" onClick={() => handleButtonClick("-")} />

                <CalculatorButton label="0" onClick={() => handleButtonClick("0")} />
                <CalculatorButton label="." onClick={() => handleButtonClick(".")} />
                <CalculatorButton label="(" onClick={() => handleButtonClick("(")} />
                <CalculatorButton label=")" onClick={() => handleButtonClick(")")} />
                <CalculatorButton label="+" variant="operator" onClick={() => handleButtonClick("+")} />
                <CalculatorButton label="xʸ" variant="operator" onClick={() => handleButtonClick("^")} />

                <CalculatorButton label="√x" variant="scientific" onClick={() => handleButtonClick("sqrt(")} />

                <CalculatorButton label="sin" variant="scientific" onClick={() => handleButtonClick("sin(")} />
                <CalculatorButton label="cos" variant="scientific" onClick={() => handleButtonClick("cos(")} />
                <CalculatorButton label="tan" variant="scientific" onClick={() => handleButtonClick("tan(")} />

                <CalculatorButton label="log" variant="scientific" onClick={() => handleButtonClick("log(")} />
                <CalculatorButton label="ln" variant="scientific" onClick={() => handleButtonClick("ln(")} />

                <CalculatorButton label="π" variant="scientific" onClick={() => handleButtonClick("pi")} />
                <CalculatorButton label="e" variant="scientific" onClick={() => handleButtonClick("e")} />

                <CalculatorButton label="C" variant="action" onClick={handleClear} />
                <CalculatorButton label="⌫" variant="action" onClick={handleBackspace} />
                <CalculatorButton label="=" variant="action" onClick={handleCalculate} disabled={isLoading} />
            </div>


        </div>

    );
}

export default Calculator;
