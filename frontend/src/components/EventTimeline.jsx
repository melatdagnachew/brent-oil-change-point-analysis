function EventTimeline({ events }) {
  if (!events || events.length === 0) {
    return null;
  }

  return (
    <div className="timeline-container">
      <h2>Major Oil Market Events</h2>

      <div className="timeline-list">
        {events.map((event, index) => (
          <div key={index} className="timeline-item">
            <strong>{event.Date}</strong>

            <h4>{event.Event}</h4>

            <p>{event.Category}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default EventTimeline;