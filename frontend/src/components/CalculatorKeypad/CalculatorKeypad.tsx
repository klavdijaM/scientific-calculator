
import CalculatorButton from "../CalculatorButton/CalculatorButton";

type CalculatorKeypadProps = {
    onInput: (value: string) => void;
    onClear: () => void;
    onBackspace: () => void;
    onCalculate: () => void;
    isLoading: boolean;
};

function CalculatorKeypad({
    onInput,
    onClear,
    onBackspace,
    onCalculate,
    isLoading
}: CalculatorKeypadProps) {
    return (
        <div className="calculator-buttons">
            <CalculatorButton label="7" onClick={() => onInput("7")} />
            <CalculatorButton label="8" onClick={() => onInput("8")} />
            <CalculatorButton label="9" onClick={() => onInput("9")} />
            <CalculatorButton label="/" variant="operator" onClick={() => onInput("/")} />

            <CalculatorButton label="4" onClick={() => onInput("4")} />
            <CalculatorButton label="5" onClick={() => onInput("5")} />
            <CalculatorButton label="6" onClick={() => onInput("6")} />
            <CalculatorButton label="*" variant="operator" onClick={() => onInput("*")} />

            <CalculatorButton label="1" onClick={() => onInput("1")} />
            <CalculatorButton label="2" onClick={() => onInput("2")} />
            <CalculatorButton label="3" onClick={() => onInput("3")} />
            <CalculatorButton label="-" variant="operator" onClick={() => onInput("-")} />

            <CalculatorButton label="0" onClick={() => onInput("0")} />
            <CalculatorButton label="." onClick={() => onInput(".")} />
            <CalculatorButton label="(" onClick={() => onInput("(")} />
            <CalculatorButton label=")" onClick={() => onInput(")")} />
            <CalculatorButton label="+" variant="operator" onClick={() => onInput("+")} />
            <CalculatorButton label="xʸ" variant="operator" onClick={() => onInput("^")} />

            <CalculatorButton label="√x" variant="scientific" onClick={() => onInput("sqrt(")} />

            <CalculatorButton label="sin" variant="scientific" onClick={() => onInput("sin(")} />
            <CalculatorButton label="cos" variant="scientific" onClick={() => onInput("cos(")} />
            <CalculatorButton label="tan" variant="scientific" onClick={() => onInput("tan(")} />

            <CalculatorButton label="log" variant="scientific" onClick={() => onInput("log(")} />
            <CalculatorButton label="ln" variant="scientific" onClick={() => onInput("ln(")} />

            <CalculatorButton label="π" variant="scientific" onClick={() => onInput("pi")} />
            <CalculatorButton label="e" variant="scientific" onClick={() => onInput("e")} />

            <CalculatorButton label="C" variant="action" onClick={onClear} />
            <CalculatorButton label="⌫" variant="action" onClick={onBackspace} />
            <CalculatorButton label="=" variant="action" onClick={onCalculate} disabled={isLoading} />
        </div>
    );
}

export default CalculatorKeypad;
