import { useState } from "react";

function Registerpage({ setteri, setAlert }) {
  //Luodaan tilamuuttujat rekisteröitymistä varten
  const [etunimi, setEtunimi] = useState("");
  const [sukunimi, setSukunimi] = useState("");
  const [email, setEmail] = useState("");
  const [ktunnus, setKtunnus] = useState("");
  const [salasana, setSalasana] = useState("");
  const [salasana2, setSalasana2] = useState("");

  //Funktio, jota kutsutaan kun käyttäjä painaa rekisteröidy-nappia
  const handleRegister = async (event) => {
    event.preventDefault();

    const data = {
      etunimi,
      sukunimi,
      email,
      ktunnus,
      salasana,
      salasana2,
    };

    try {
      const response = await fetch(
        `${import.meta.env.API_URL}?action=register`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        },
      );

      const result = await response.json();

      if (result.success) {
        setteri('login')
        setAlert({
            message: "Rekisteröinti onnistui. Voit nyt kirjautua sisään",
            type: "success"
        })

        setEtunimi("");
        setSukunimi("");
        setEmail("");
        setKtunnus("");
        setSalasana("");
        setSalasana2("");
      } else {
        setAlert({
            message: result.error,
            type: "danger"
        })
      }
    } catch (error) {
        setAlert({
        message: "Virhe yhteydessä palvelimeen.",
        type: "danger"
  });
    }
  };

  return (
    <>
      <div className="container">
        <div className="row d-flex justify-content-center align-items-center mt-4">
          <div className="col-md-8 col-lg-6 ">
            <form
              id="loginForm"
              name="loginForm"
              onSubmit={handleRegister}
            >
              <h3 className="text-center">
                Rekisteröidy käyttäjäksi Oulun seudun luontoseuran sivuille
              </h3>
              <div className="form-outline mb-2 mt-4">
                <label className="form-label" htmlFor="etunimi">
                  Etunimi
                </label>
                <input
                  name="etunimi"
                  type="text"
                  id="etunimi"
                  className="form-control form-control-lg"
                  placeholder=""
                  value={etunimi}
                  onChange={(e) => setEtunimi(e.target.value)}
                  required
                />
              </div>
              <div className="form-outline mb-2">
                <label className="form-label" htmlFor="sukunimi">
                  Sukunimi
                </label>
                <input
                  name="sukunimi"
                  type="text"
                  id="sukunimi"
                  className="form-control form-control-lg"
                  placeholder=""
                  value={sukunimi}
                  onChange={(e) => setSukunimi(e.target.value)}
                  required
                />
              </div>
              <div className="form-outline mb-2">
                <label className="form-label" htmlFor="email">
                  Sähköpostiosoite
                </label>
                <input
                  name="email"
                  type="email"
                  id="email"
                  className="form-control form-control-lg"
                  placeholder=""
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="form-outline mb-2">
                <label className="form-label" htmlFor="ktunnus">
                  Käyttäjätunnus
                </label>
                <input
                  name="ktunnus"
                  type="text"
                  id="ktunnus"
                  className="form-control form-control-lg"
                  placeholder=""
                  value={ktunnus}
                  onChange={(e) => setKtunnus(e.target.value)}
                  required
                />
              </div>
              <div data-mdb-input-init className="form-outline mb-2">
                <label className="form-label" htmlFor="salasana">
                  Salasana
                </label>
                <input
                  type="password"
                  name="salasana"
                  id="salasana"
                  className="form-control form-control-lg"
                  placeholder=""
                  value={salasana}
                  onChange={(e) => setSalasana(e.target.value)}
                  required
                />
              </div>
              <div data-mdb-input-init className="form-outline mb-2">
                <label className="form-label" htmlFor="salasana2">
                  Vahvista salasana
                </label>
                <input
                  type="password"
                  name="salasana2"
                  id="salasana2"
                  className="form-control form-control-lg"
                  placeholder=""
                  value={salasana2}
                  onChange={(e) => setSalasana2(e.target.value)}
                  required
                />
              </div>
              <div className="text-center text-lg-start mt-4">
                <button
                  type="submit"
                  name="submit"
                  value="Register"
                  className="btn btn-primary btn-md"
                  style={{ paddingLeft: "2.5rem", paddingRight: "2.5rem" }}
                >
                  Rekisteröidy
                </button>
                <div className="small fw-bold mt-2 pt-1 mb-0">
                  Oletko jo rekisteröitynyt?{" "}
                  <a className="link-primary" onClick={() => setteri("login")} style={{cursor: 'pointer'}}>
                    Kirjaudu sisään.
                  </a>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default Registerpage;
