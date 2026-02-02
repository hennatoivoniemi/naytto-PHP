import { useEffect, useRef, useState } from "react";
import './Intro.css'

function Intro() {
  const [visible, setVisible] = useState(false);
  const ref = useRef();

  //Spessuefekti introtekstille
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.2,
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className={`intro-text ${visible ? "visible" : ""}`}
    >
      <p>
        Oulun seudun luontoseura perustettiin vuonna 2011 intohimosta lähiluontoon ja yhteiseen retkeilyyn. Seuran perustajat halusivat luoda paikan, jossa luonnosta kiinnostuneet ihmiset voivat kokoontua, oppia tuntemaan ympäröivää luontoa ja jakaa kokemuksiaan turvallisessa ja kannustavassa yhteisössä. Alusta asti seurassa on järjestetty säännöllisiä retkiä, luontokävelyjä ja työpajoja, joissa yhdistyvät sekä luonnontuntemus että yhteisöllinen tekeminen.
      </p>
      <p>
        Vuosien varrella seura on kasvanut monipuoliseksi yhteisöksi, joka tavoittaa kaikenikäisiä luonnon ystäviä. Seuran toimintaa on laajennettu muun muassa lintuhavaintojen, sienestysretkien ja ympäristökasvatusprojektien muodossa. Luontoseura on säilyttänyt alkuperäisen mission: tarjota jäsenilleen mahdollisuus nauttia luonnon rauhasta, oppia uutta ja edistää kestävää luontosuhdetta Oulun seudulla.
      </p>
    </section>
  );
}

export default Intro;