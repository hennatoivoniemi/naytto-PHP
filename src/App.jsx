import { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.css";
import "./App.css";
import NavbarComponent from "./NavbarComponent";
import Alert from "./Alert";
import Frontpage from "./Frontpage";
import Eventpage from "./Eventpage";
import Contactpage from "./Contactpage";
import Loginpage from "./Loginpage";
import Profile from "./Profile";
import Registerpage from "./Registerpage";

function App() {
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const breakpoint = 1200;
  const [hamburgerOpen, setHamburgerOpen] = useState(false);
  const [alert, setAlert] = useState({
    message: "",
    type: "success",
  });
  const [tapahtumat, setTapahtumat] = useState([]);
  const [user, setUser] = useState(null);
  const [show, setShow] = useState([
    { name: "frontpage", isActive: true },
    { name: "events", isActive: false },
    { name: "contact", isActive: false },
    { name: "login", isActive: false },
    { name: "register", isActive: false },
    { name: "profile", isActive: false },
  ]);

  // UseEffect seuraa ikkunan leveyttä
  useEffect(() => {
    window.addEventListener("resize", () => setWindowWidth(window.innerWidth));
  }, []);

  //Haetaan tapahtumien tiedot tietokannasta:
useEffect(() => {
  fetch(`${import.meta.env.API_URL}?action=get_events`)
    .then(res => res.text())
    .then(txt => {
      // console.log("Server response:", txt);
      try {
        const data = JSON.parse(txt);
        if (data.success && Array.isArray(data.events)) {
          setTapahtumat(data.events); // <-- käytä data.events
        } else {
          setTapahtumat([]);
          setAlert({
            message: "Tapahtumien haku epäonnistui: data ei ole taulukko",
            type: "danger",
          });
        }
      } catch (err) {
        console.error("JSON parse error:", err);
        setTapahtumat([]);
        setAlert({
          message: "Tapahtumien haku epäonnistui: virheellinen JSON",
          type: "danger",
        });
      }
    })
    .catch(err => {
      console.error("Fetch error:", err);
      setTapahtumat([]);
      setAlert({
        message: "Tapahtumien haku epäonnistui: ei saatu vastausta palvelimelta",
        type: "danger",
      });
    });
}, []);

// Säilytä kirjautuminen
useEffect(() => {
  const savedUser = localStorage.getItem("user");
  if (savedUser) {
    const userData = JSON.parse(savedUser);
    setUser(userData); // tallennetaan user-tila
  }
}, []);

  function setteri(value) {
    const newArray = show.map((element) => {
      if (element.name === value) {
        element.isActive = true;
        return element;
      } else if (element.name !== value && element.isActive === true) {
        element.isActive = false;
        return element;
      } else {
        return element;
      }
    });

    setShow(newArray);
    windowWidth < breakpoint ? setHamburgerOpen(false) : null;
    window.scrollTo(0, 0);
  }
// Uloskirjaus poistaa käyttäjän tiedon localStoragesta, palataan etusivulle
  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    setteri("frontpage");
  };

// Muutetaan päivämäärä luettavampaan muotoon
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("fi-FI");
  };

  return (
    <>
      <div className="container justify-content-center mb-4">
        <NavbarComponent
          breakpoint={breakpoint}
          windowWidth={windowWidth}
          setteri={setteri}
          hamburgerOpen={hamburgerOpen}
          setHamburgerOpen={setHamburgerOpen}
          user={user}
          handleLogout={handleLogout}
        />
        <Alert
          message={alert.message}
          type={alert.type}
          clear={() => setAlert({ message: "", type: "success" })}
        />
        {show[0].isActive ? (
          <Frontpage
            windowWidth={windowWidth}
            setteri={setteri}
            tapahtumat={tapahtumat}
            formatDate={formatDate}
          />
        ) : null}
        {show[1].isActive ? <Eventpage tapahtumat={tapahtumat} user={user} formatDate={formatDate} setAlert={setAlert}/> : null}
        {show[2].isActive ? <Contactpage setAlert={setAlert}/> : null}
        {show[3].isActive ? (
          <Loginpage setteri={setteri} setAlert={setAlert} setUser={setUser} />
        ) : null}
        {show[4].isActive ? (
          <Registerpage setteri={setteri} setAlert={setAlert} />
        ) : null}
        {show[5].isActive ? (
          <Profile
            user={user}
            setUser={setUser}
            setteri={setteri}
            handleLogout={handleLogout}
            formatDate={formatDate}
            setAlert={setAlert}
          />
        ) : null}
      </div>
    </>
  );
}

export default App;
