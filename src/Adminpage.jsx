import { useEffect, useState } from "react";

function Adminpage({  user, setAlert, formatDate }) {
  const [events, setEvents] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingUsers, setLoadingUsers] = useState(true);

  // Haetaan tapahtumat ja ilmoittautumiset
  useEffect(() => {
    if (!user) return;
    setLoading(true);

    const fetchEvents = async () => {
      try {
        const res = await fetch(
        `${import.meta.env.API_URL}?action=get_admin_events`,
          { method: "GET" }
        );

        const data = await res.json();

        // Tarkistetaan, että serveri palauttaa success + events-taulukon
        if (data.success && Array.isArray(data.events)) {
          setEvents(data.events);
        } else {
          setEvents([]);
          setAlert({
            message:
              "Virhe haettaessa tapahtumia: " + (data.error || "Tuntematon virhe"),
            type: "danger",
          });
        }
      } catch (err) {
        setAlert({
          message: "Virhe yhteydessä palvelimeen",
          type: "danger",
        });
        setEvents([]);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, [setAlert, user]);

  // Haetaan kaikki käyttäjät
  useEffect(() => {
    if (!user) return;
    setLoadingUsers(true);

    const fetchUsers = async () => {
      try {
        const res = await fetch(
          `${import.meta.env.API_URL}?action=get_all_users`,
          { method: "GET" }
        );

        const data = await res.json();

        // Tarkistetaan, että serveri palauttaa success + users-taulukon
        if (data.success && Array.isArray(data.users)) {
          setUsers(data.users);
        } else {
          setUsers([]);
          setAlert({
            message:
              "Virhe haettaessa käyttäjiä: " + (data.error || "Tuntematon virhe"),
            type: "danger",
          });
        }
      } catch (err) {
        setAlert({
          message: "Virhe yhteydessä palvelimeen",
          type: "danger",
        });
        setUsers([]);
      } finally {
        setLoadingUsers(false);
      }
    };

    fetchUsers();
  }, [setAlert, user]);

  // Adminilla oikeus poistaa käyttäjätilejä
  const handleDeleteUser = async (userId) => {
    if (!window.confirm("Haluatko varmasti poistaa tämän käyttäjän?")) return;

    try {
      const res = await fetch(
        `${import.meta.env.API_URL}?action=delete_user`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ userId }),
        }
      );

      const data = await res.json();

      if (data.success) {
        setUsers(users.filter((u) => u.kayttaja_id !== userId));
        setAlert({
          message: "Käyttäjä poistettu onnistuneesti",
          type: "success",
        });
      } else {
        setAlert({
          message:
            "Virhe käyttäjän poistossa: " + (data.error || "Tuntematon virhe"),
          type: "danger",
        });
      }
    } catch (err) {
      setAlert({
        message: "Virhe yhteydessä palvelimeen",
        type: "danger",
      });
    }
  };

  // Adminilla oikeus poistaa käyttäjien ilmoittautumisia
  const handleDeleteSignup = async (signup_id) => {
    try {
      const res = await fetch(
        `${import.meta.env.API_URL}?action=delete_admin_signup`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ signup_id }),
        }
      );

      const data = await res.json();

      if (data.success) {
        setAlert({
          message: "Ilmoittautuminen poistettu onnistuneesti",
          type: "success",
        });

        // Päivitetään events-luettelo poistamalla kyseinen ilmoittautuminen
        setEvents((prevEvents) =>
          prevEvents.map((event) => ({
            ...event,
            signups: event.signups.filter((s) => s.signup_id !== signup_id),
          }))
        );
      } else {
        setAlert({
          message:
            "Virhe poistettaessa ilmoittautumista: " +
            (data.error || "Tuntematon virhe"),
          type: "danger",
        });
      }
    } catch (err) {
      setAlert({
        message: "Virhe yhteydessä palvelimeen",
        type: "danger",
      });
    }
  };

  if (loading || loadingUsers) return <p>Ladataan ...</p>;

  return (
    <div className="container mt-4">
      <h2 className="text-center">OSL ADMIN</h2>
      <h5 className="font-weight-bold">Hallinnoi tulevia tapahtumia:</h5>
      {events.length === 0 ? (
        <p>Ei tapahtumia</p>
      ) : (
        events.map((event) => (
          <div className="card mb-3" key={event.id}>
            <h5 className="card-header">
              {event.title} — {formatDate(event.date)}
            </h5>
            <div className="card-body">
              <h6>Ilmoittautuneet:</h6>
              {event.signups?.length === 0 ? (
                <p>Ei ilmoittautumisia</p>
              ) : (
                <ul className="list-group">
                  {event.signups?.map((signup) => (
                    <li
                      className="list-group-item d-flex justify-content-between align-items-center"
                      key={signup.signup_id}
                    >
                      {signup.etunimi} {signup.sukunimi}
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => handleDeleteSignup(signup.signup_id)}
                      >
                        Poista
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        ))
      )}

      <h5 className="mt-5">Hallitse käyttäjätilejä:</h5>
      {loadingUsers ? (
        <p>Ladataan käyttäjiä...</p>
      ) : users.length === 0 ? (
        <p>Ei käyttäjiä</p>
      ) : (
        <table className="table table-striped">
          <thead>
            <tr>
              <th>Etunimi</th>
              <th>Sukunimi</th>
              <th>Email</th>
              <th>Käyttäjätunnus</th>
              <th>Liittynyt</th>
              <th>Toiminnot</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.kayttaja_id}>
                <td>{user.etunimi}</td>
                <td>{user.sukunimi}</td>
                <td>{user.email}</td>
                <td>{user.ktunnus}</td>
                <td>{formatDate(user.liittynyt)}</td>
                <td>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => handleDeleteUser(user.kayttaja_id)}
                  >
                    Poista käyttäjä
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Adminpage;
