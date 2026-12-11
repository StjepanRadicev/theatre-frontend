const Spinners = ({ size = 20, className = "" }) => {
    return (
        <span
            role="status"
            aria-label="Učitavanje"
            style={{ width: size, height: size }}
            className={`inline-block shrink-0 animate-spin rounded-full border-2 border-current border-r-transparent ${className}`}
        />
    );
};

export default Spinners;