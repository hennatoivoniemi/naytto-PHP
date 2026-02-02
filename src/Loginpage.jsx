import { useState } from "react";

function Loginpage({ setteri, setAlert, setUser }) {
  //Luodaan tilamuuttujat käyttäjätunnuksen ja salasanan tallentamiseksi
  const [ktunnus, setKtunnus] = useState("");
  const [salasana, setSalasana] = useState("");

  //Funktio jota kutsutaan kun käyttäjä painaa kirjaudu-nappia
  const handleLogin = async (e) => {
    e.preventDefault();

    const data = { ktunnus, salasana };

    try {
      const res = await fetch(
        `${import.meta.env.API_URL}?action=login`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        }
      );

      const result = await res.json();

      if (result.success) {
        const userData = result.user;

        setUser(userData);
        setteri("profile");
        localStorage.setItem("user", JSON.stringify(userData));

        setAlert({
          message: "Tervetuloa, olet nyt kirjautunut sisään.",
          type: "success",
        });
      } else {
        setAlert({
          message: result.error,
          type: "danger",
        });
      }
    } catch (error) {
      console.error(error);
      setAlert({
        message: "Virhe yhteydessä palvelimeen",
        type: "danger",
      });
    }
  };

  return (
    <>
      <div className="container">
        <div className="row d-flex justify-content-center align-items-center mt-4">
          <div className="col-md-8 col-lg-6">
            <form onSubmit={handleLogin}>
              <h3 className="text-center mb-4">Kirjaudu sisään</h3>

              <div className="form-outline mb-2">
                <label className="form-label">Käyttäjätunnus</label>
                <input
                  type="text"
                  className="form-control form-control-lg"
                  value={ktunnus}
                  onChange={(e) => setKtunnus(e.target.value)}
                  required
                />
              </div>

              <div className="form-outline mb-3">
                <label className="form-label">Salasana</label>
                <input
                  type="password"
                  className="form-control form-control-lg"
                  value={salasana}
                  onChange={(e) => setSalasana(e.target.value)}
                  required
                />
              </div>

              <div className="mt-3">
                <button className="btn btn-primary" type="submit">
                  Kirjaudu
                </button>
              </div>

              <div className="small fw-bold mt-2">
                Ei vielä tunnusta?{" "}
                <a onClick={() => setteri("register")} className="link-primary" style={{cursor: 'pointer'}}>
                  Rekisteröidy käyttäjäksi täällä.
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default Loginpage;
