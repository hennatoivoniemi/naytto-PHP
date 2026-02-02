import { useState } from "react";

function Contactpage({ setAlert }) {
    //Luodaan tilamuuttujat jotka tarvitaan yhteydenottoon
  const [email, setEmail] = useState("");
  const [nimi, setNimi] = useState("");
  const [viesti, setViesti] = useState("");
  const [tyyppi, setTyyppi] = useState("Palaute");

  //Funktio jota kutsutaan kun käyttäjä painaa lähetä-nappia
  const handleSubmit = async (event) => {
    event.preventDefault();

    const data = { email, nimi, viesti, tyyppi };

    try {
      const response = await fetch(
        `${import.meta.env.API_URL}?action=save_contact`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        }
      );

      const result = await response.json();

      if (result.success) {
        setAlert({
          message: "Kiitos yhteydenotostasi!",
          type: "success",
        });

        setEmail("");
        setNimi("");
        setViesti("");
        setTyyppi("Palaute");
      } else {
        setAlert({
          message: result.error,
          type: "danger",
        });
      }
    } catch (error) {
      setAlert({
        message: "Virhe yhteydessä palvelimeen.",
        type: "danger",
      });
    }
  };

  return (
    <>
      <div className="container">
        <div className="row d-flex justify-content-center align-items-center mt-4">
          <div className="col-md-8 col-lg-6">
            <form onSubmit={handleSubmit}>
              <h3 className="text-center mb-4">Ota yhteyttä</h3>

              <div className="form-outline mb-2">
                <label htmlFor="email" className="form-label">
                  Sähköpostiosoite
                </label>
                <input
                  type="email"
                  className="form-control form-control-lg"
                  id="email"
                  placeholder="esimerkki@mail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="form-outline mb-2">
                <label htmlFor="nimi" className="form-label">
                  Nimi
                </label>
                <input
                  type="text"
                  className="form-control form-control-lg"
                  id="nimi"
                  placeholder="Maija Meikäläinen"
                  value={nimi}
                  onChange={(e) => setNimi(e.target.value)}
                />
              </div>

              <fieldset className="form-outline mb-3">
                <div className="form-check">
                  <input
                    className="form-check-input"
                    type="radio"
                    name="type"
                    id="palaute"
                    value="Palaute"
                    checked={tyyppi === "Palaute"}
                    onChange={() => setTyyppi("Palaute")}
                  />
                  <label className="form-check-label" htmlFor="palaute">
                    Palaute
                  </label>
                </div>

                <div className="form-check">
                  <input
                    className="form-check-input"
                    type="radio"
                    name="type"
                    id="yhteydenotto"
                    value="Yhteydenottopyyntö"
                    checked={tyyppi === "Yhteydenottopyyntö"}
                    onChange={() => setTyyppi("Yhteydenottopyyntö")}
                  />
                  <label
                    className="form-check-label"
                    htmlFor="yhteydenotto"
                  >
                    Yhteydenottopyyntö
                  </label>
                </div>
              </fieldset>

              <div className="form-outline mb-3">
                <label htmlFor="viesti" className="form-label">
                  Viesti
                </label>
                <textarea
                  className="form-control form-control-lg"
                  id="viesti"
                  rows="3"
                  value={viesti}
                  onChange={(e) => setViesti(e.target.value)}
                  required
                ></textarea>
              </div>

              <div className="mt-3">
                <button type="submit" className="btn btn-primary">
                  Lähetä
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default Contactpage;
