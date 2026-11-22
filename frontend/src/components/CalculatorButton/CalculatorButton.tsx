type CalculatorButtonProps = {
    label: string;
    onClick: () => void;
    variant?: "number" | "operator" | "scientific" | "action";
    disabled?: boolean;
};

function CalculatorButton({
    label,
    onClick,
    variant = "number",
    disabled = false
}: CalculatorButtonProps) {
    return (
        <button
            className={`calculator-button calculator-button--${variant}`}
            onClick={onClick}
            disabled={disabled}
        >
            {label}
        </button>
    );
}

export default CalculatorButton;
