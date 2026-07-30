function SummaryCards({ summary }) {
  if (!summary) return null;

  return (
    <div className="summary-grid">

      <div className="card">
        <h3>Average Price</h3>
        <p>${summary.average_price}</p>
      </div>

      <div className="card">
        <h3>Maximum Price</h3>
        <p>${summary.maximum_price}</p>
      </div>

      <div className="card">
        <h3>Minimum Price</h3>
        <p>${summary.minimum_price}</p>
      </div>

      <div className="card">
        <h3>Volatility</h3>
        <p>{summary.volatility}</p>
      </div>

    </div>
  );
}

export default SummaryCards;