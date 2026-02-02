import "./NavbarComponent.css";
import logo from "./assets/images/logo-luonto.png";
import { Icon } from "@iconify/react";

function NavbarComponent(props) {
  const { breakpoint, windowWidth, setteri, hamburgerOpen, setHamburgerOpen, user, handleLogout } = props;
//Navigointipalkki ikkunan koon mukaan:
  return (
    <>
                {windowWidth < breakpoint
                ?
                <>
                    <div className="container-fluid navbar-sticky" id="navbar">
                        <div className="row align-items-center text-center">
                            <div className="col-12" onClick={() => setteri('frontpage')}><img id='logo' className="img-fluid" src={logo} /></div>
                            {hamburgerOpen === true
                                ?
                                <>
                                    <div className="col-12" id="hamburger" onClick={() => setHamburgerOpen(!hamburgerOpen)}>
                                       <Icon icon="line-md:menu-to-close-transition" className="fs-1" />
                                    </div>
                                    <div className="col-12 py-2 navLink" onClick={() => setteri('frontpage')}>Etusivu</div>
                                    <div className="col-12 py-2 navLink" onClick={() => setteri('events')}>Tapahtumat</div>
                                    <div className="col-12 py-2 navLink" onClick={() => setteri('contact')}>Ota yhteyttä</div>
                                    {!user ? <div className="col-12 py-2 navLink" onClick={() => setteri('register')}>Rekisteröidy</div> : <div className="col-12 py-2 navLink" onClick={() => setteri('profile')}>Oma profiili</div>}
                                    {!user ? (<div className="col-12 py-2 navLink" onClick={() => setteri('login')}>Kirjaudu sisään</div> ) : (<div className="col-12 py-2 navLink" onClick={handleLogout}>Kirjaudu ulos</div>)}
                                </>
                                :
                                <div className="col-12 justify-content-center mb-3" id="hamburger" onClick={() => setHamburgerOpen(!hamburgerOpen)}>
                                  <Icon icon="line-md:close-to-menu-transition" className="fs-1" />
                                </div>
                            }
                        </div>
                    </div>
                </>
                :
                <>
                    <div className="container-fluid navbar-sticky" id="navbar">
                        <div className="row">
                            <div className="col-2 d-flex">
                                <div className="navLinkLogo" onClick={() => setteri('frontpage')}><img id='logo' className="img-fluid" src={logo} /></div>
                            </div>
                            <div className="col-10 d-flex align-items-center justify-content-end gap-4">
                                <div className="navLink p-2" onClick={() => setteri('frontpage')}>Etusivu</div>
                                <div className="navLink p-2" onClick={() => setteri('events')}>Tapahtumat</div>
                                <div className="navLink p-2" onClick={() => setteri('contact')}>Ota yhteyttä</div>
                            
                                {!user ? <div className="navLink p-2" onClick={() => setteri('register')}>Rekisteröidy</div> : <div className="navLink p-2" onClick={() => setteri('profile')}>Oma profiili</div>}
                                {!user? <div className="navLink p-2" onClick={() => setteri('login')}>Kirjaudu sisään</div> : <div className="navLink p-2" onClick={handleLogout}>Kirjaudu ulos</div>}
                            </div>
                        </div>
                    </div>
                </>
            }
    </>
  )
}

export default NavbarComponent;
