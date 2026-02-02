import Profilepage from "./Profilepage";
import Adminpage from "./Adminpage";

function Profile({user, setUser, setteri, handleLogout, formatDate, setAlert,}) {

    console.log("Kirjautunut käyttäjä:", user);
    
    //Renderöidään joko tavallisen käyttäjän näkymä tai admin-näkymä kun käyttäjä on kirjautunut:
  return (
    <>
      {user ? (
        user.ktunnus === "admin" ? (
          <Adminpage user={user} formatDate={formatDate} setAlert={setAlert} />
        ) : (
          <Profilepage
            user={user}
            setUser={setUser}
            setteri={setteri}
            handleLogout={handleLogout}
            formatDate={formatDate}
            setAlert={setAlert}
          />
        )
      ) : (
        <p>Ladataan...</p>
      )}
    </>
  );
}

export default Profile;
