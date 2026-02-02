import './EventSummary.css';

//Etusivulle tiivistelmä tulevista tapahtumista:
function EventSummary({setteri, tapahtumat, formatDate}) {

  return (
    <section className="upcoming-events">
      <h2>Tulevat tapahtumat</h2>
      <div className="events-grid">
        {tapahtumat.map((tapahtuma) => (
          <div
            key={tapahtuma.id}
            className="event-card"
            onClick={() => setteri('events')}
          >
            <div className="event-date">{formatDate(tapahtuma.date)}</div>
            <div className="event-title">{tapahtuma.title}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default EventSummary;
