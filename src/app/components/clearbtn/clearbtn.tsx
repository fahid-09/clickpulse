type ClearButtonProps = {
    onClear: () => void;
};

const ClearButton = ({ onClear }: ClearButtonProps) => {
    return (
        <button
            onClick={onClear}
            style={{
                border: "none",
                background: "none",
                color: "var(--foreground)",
                cursor: "pointer"
            }}
        >
            Clear Result
        </button>
    );
};

export default ClearButton;