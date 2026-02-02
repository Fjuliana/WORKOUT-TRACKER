const BurnSummary = ({ duration, cpm }) => {
    const totalBurn = duration * cpm;

    return (
        <div className="summary">
            <h3 className="summary-title">Workout Summary</h3>
            {(
                <>
                    <div className="stat-row">
                        <span className="stat-label">Duration:</span>
                        <span className="stat-value">{duration} mins</span>
                    </div>
                    <div className="stat-row">
                        <span className="stat-label">Rate:</span>
                        <span className="stat-value">{cpm} cal/min</span>
                    </div>
                    <div className="summary-card">
                        <p className="summary-label">Total Burned</p>
                        <h2 className="summary-value animate-pop">{totalBurn.toFixed(1)}</h2>
                        <p className="summary-unit">calories</p>
                    </div>
                </>
            )}
        </div>
    );
};

export default BurnSummary;