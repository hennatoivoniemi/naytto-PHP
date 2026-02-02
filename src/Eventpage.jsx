function Eventpage({ tapahtumat, user, formatDate, setAlert }) {

// Funktio ilmoittautumisen käsittelyyn
    const handleSignup = async (tapahtuma_id) => {
    try {
      const res = await fetch(
        `${import.meta.env.API_URL}?action=signup_event`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            tapahtuma_id,
            kayttaja_id: user.id
          })
        }
      );

      const data = await res.json();

      if (data.success) {
        setAlert({
          message: "Ilmoittautuminen onnistui!",
          type: "success"
        });
      } else {
        setAlert({
          message: data.error,
          type: "warning"
        });
      }
    } catch {
      setAlert({
        message: "Virhe yhteydessä palvelimeen",
        type: "danger"
      });
    }
  };

  return (
    <>
      <div className="container">
        <div className="row text-center mb-4">
          <h2 className="p-4">Tulevat tapahtumat</h2>
        </div>
        {tapahtumat.map((tapahtuma) => (
          <div className="card mb-4" key={tapahtuma.id}>
            <h5 className="card-header">{formatDate(tapahtuma.date)}</h5>
            <div className="card-body">
              <h5 className="card-title">{tapahtuma.title}</h5>
              <p className="card-text">{tapahtuma.text}</p>
              {/* Ilmoittautumispainike näkyvissä vain kirjautuneille käyttäjille */}
              {user && user.ktunnus != 'admin' ?  <a className="btn btn-primary" onClick={() => handleSignup(tapahtuma.id)}>
                Ilmoittaudu mukaan
              </a> : null}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default Eventpage;
