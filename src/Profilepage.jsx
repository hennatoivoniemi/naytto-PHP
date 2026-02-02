import { useEffect, useState } from "react";

function Profilepage({ user, setUser, setteri, handleLogout, formatDate, setAlert }) {
  const [profile, setProfile] = useState(null);
  const [signups, setSignups] = useState([]);
  const [editingField, setEditingField] = useState(null);
  const [editValue, setEditValue] = useState("");
  const [error, setError] = useState("");
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [newPassword2, setNewPassword2] = useState("");

  // Haetaan käyttäjätiedot tietokannasta
  useEffect(() => {
    if (!user) return;

    const fetchProfile = async () => {
      try {
        const res = await fetch(
          `${import.meta.env.API_URL}?action=get_profile`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ userId: user.id }),
          }
        );
        const data = await res.json();
        if (data.success && data.user) {
          setProfile(data.user);
        } else {
          setProfile(null);
          setError(data.error || "Tuntematon virhe profiilia haettaessa");
        }
      } catch {
        setProfile(null);
        setError("Virhe haettaessa profiilitietoja");
      }
    };

    fetchProfile();
  }, [user]);

  // Haetaan käyttäjän ilmoittautumiset
  useEffect(() => {
    if (!user) return;

    const fetchSignups = async () => {
      try {
        const res = await fetch(
          `${import.meta.env.API_URL}?action=get_signups`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ userId: user.id }),
          }
        );
        const data = await res.json();
        if (data.success && Array.isArray(data.signups)) {
          setSignups(data.signups);
        } else {
          setSignups([]);
          setError(data.error || "Tuntematon virhe ilmoittautumistietoja haettaessa");
        }
      } catch {
        setSignups([]);
        setError("Virhe haettaessa ilmoittautumistietoja");
      }
    };

    fetchSignups();
  }, [user]);

  if (error) return <p>{error}</p>;
  if (!profile) return <p>Ladataan...</p>;

  //Muutetaan käyttäjätietoja
  const handleSave = async (field) => {
    try {
      const res = await fetch(
        `${import.meta.env.API_URL}?action=update_profile`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ userId: user.id, field, value: editValue }),
        }
      );
      const data = await res.json();
      if (data.success) {
        setProfile({ ...profile, [field]: editValue });
        setEditingField(null);
        setAlert({ message: "Käyttäjätiedot päivitetty onnistuneesti", type: "success" });
      } else {
        setAlert({ message: data.error || "Virhe tietojen tallennuksessa", type: "danger" });
      }
    } catch {
      setAlert({ message: "Virhe tietojen tallennuksessa", type: "danger" });
    }
  };

  //Vaihdetaan salasana
  const handlePasswordChange = async () => {
    if (!oldPassword || !newPassword || !newPassword2) {
      setAlert({ message: "Täytä kaikki kentät", type: "danger" });
      return;
    }
    if (newPassword !== newPassword2) {
      setAlert({ message: "Uudet salasanat eivät täsmää", type: "danger" });
      return;
    }
    try {
      const res = await fetch(
        `${import.meta.env.API_URL}?action=change_password`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ userId: user.id, oldPassword, newPassword }),
        }
      );
      const data = await res.json();
      if (data.success) {
        setAlert({ message: "Salasana vaihdettu", type: "success" });
        setOldPassword("");
        setNewPassword("");
        setNewPassword2("");
      } else {
        setAlert({ message: data.error || "Virhe salasanan vaihdossa", type: "danger" });
      }
    } catch {
      setAlert({ message: "Virhe salasanan vaihdossa", type: "danger" });
    }
  };

  const handleDelete = async (signup_id) => {
    try {
      const res = await fetch(
        `${import.meta.env.API_URL}?action=delete_signup`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ signup_id }),
        }
      );
      const data = await res.json();
      if (data.success) setSignups(signups.filter((s) => s.signup_id !== signup_id));
      else setAlert({ message: data.error || "Virhe poistettaessa ilmoittautumista", type: "danger" });
    } catch {
      setAlert({ message: "Virhe poistettaessa ilmoittautumista", type: "danger" });
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="text-center">Oma profiili</h2>
      <h5>Tervetuloa takaisin {profile.etunimi}!</h5>
      <div className="small">
        Olet rekisteröitynyt palvelun käyttäjäksi {formatDate(profile.liittynyt)}.
      </div>

      <h5 className="mt-4">Omat ilmoittautumiseni:</h5>
      {signups.length === 0 ? (
        <p>Et ole vielä ilmoittautunut tapahtumiin.</p>
      ) : (
        signups.map((signup) => (
          <div key={signup.signup_id} className="card mb-2">
            <div className="card-body d-flex justify-content-between align-items-center">
              <div>
                <strong>{signup.nimi}</strong>
                <div className="small">{formatDate(signup.ajankohta)}</div>
              </div>
              <button className="btn btn-danger btn-sm" onClick={() => handleDelete(signup.signup_id)}>
                Poista ilmoittautuminen
              </button>
            </div>
          </div>
        ))
      )}

      <h5 className="mt-4">Omat tiedot:</h5>
      <table className="table table-striped mb-4">
        <tbody>

          <tr className="row">
            <th className="col-md-3 col-4">Etunimi:</th>
            <td className="col-md-3 col-4">
              {editingField === "etunimi" ? (
                <input type="text" className="form-control form-control-sm" value={editValue} onChange={(e) => setEditValue(e.target.value)} />
              ) : (
                <>{profile.etunimi}</>
              )}
            </td>
            <td className="col-md-3 col-4">
              {editingField === "etunimi" ? (
                <>
                  <button className="btn btn-sm btn-success" onClick={() => handleSave("etunimi")}>Tallenna</button>
                  <button className="btn btn-sm btn-secondary" onClick={() => setEditingField(null)}>Peruuta</button>
                </>
              ) : (
                <button className="btn btn-sm btn-light" onClick={() => { setEditingField("etunimi"); setEditValue(profile.etunimi); }}>Muokkaa</button>
              )}
            </td>
          </tr>

          <tr className="row">
            <th className="col-md-3 col-4">Sukunimi:</th>
            <td className="col-md-3 col-4">
              {editingField === "sukunimi" ? (
                <input type="text" className="form-control form-control-sm" value={editValue} onChange={(e) => setEditValue(e.target.value)} />
              ) : (
                <>{profile.sukunimi}</>
              )}
            </td>
            <td className="col-md-3 col-4">
              {editingField === "sukunimi" ? (
                <>
                  <button className="btn btn-sm btn-success" onClick={() => handleSave("sukunimi")}>Tallenna</button>
                  <button className="btn btn-sm btn-secondary" onClick={() => setEditingField(null)}>Peruuta</button>
                </>
              ) : (
                <button className="btn btn-sm btn-light" onClick={() => { setEditingField("sukunimi"); setEditValue(profile.sukunimi); }}>Muokkaa</button>
              )}
            </td>
          </tr>

          <tr className="row">
            <th className="col-md-3 col-4">Email:</th>
            <td className="col-md-3 col-4">
              {editingField === "email" ? (
                <input type="email" className="form-control form-control-sm" value={editValue} onChange={(e) => setEditValue(e.target.value)} />
              ) : (
                <>{profile.email}</>
              )}
            </td>
            <td className="col-md-3 col-4">
              {editingField === "email" ? (
                <>
                  <button className="btn btn-sm btn-success" onClick={() => handleSave("email")}>Tallenna</button>
                  <button className="btn btn-sm btn-secondary" onClick={() => setEditingField(null)}>Peruuta</button>
                </>
              ) : (
                <button className="btn btn-sm btn-light" onClick={() => { setEditingField("email"); setEditValue(profile.email); }}>Muokkaa</button>
              )}
            </td>
          </tr>

          <tr className="row">
            <th className="col-md-3 col-4">Käyttäjätunnus:</th>
            <td className="col-md-6 col-8">{profile.ktunnus}</td>
          </tr>
        </tbody>
      </table>

      <h5 className="mt-4">Vaihda salasana:</h5>
      <div className="col-12 col-md-6 mb-2">
        <input type="password" className="form-control" placeholder="Nykyinen salasana" value={oldPassword} onChange={(e) => setOldPassword(e.target.value)} />
      </div>
      <div className="col-12 col-md-6 mb-2">
        <input type="password" className="form-control" placeholder="Uusi salasana" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} />
      </div>
      <div className="col-12 col-md-6 mb-2">
        <input type="password" className="form-control" placeholder="Vahvista uusi salasana" value={newPassword2} onChange={(e) => setNewPassword2(e.target.value)} />
      </div>
      <button className="btn btn-primary" onClick={handlePasswordChange}>Vaihda salasana</button>
    </div>
  );
}

export default Profilepage;
