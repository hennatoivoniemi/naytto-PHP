import { useEffect, useState } from 'react';
import './Banner.css';
import metsa from './assets/images/metsa.jpg';
import sieni from './assets/images/sieni.jpg';
import linnut from './assets/images/linnut.jpg';

const images = [metsa, sieni, linnut];

//Etusivun kuvabanneri
function Banner() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="hero">
      {images.map((img, i) => (
        <div
          key={i}
          className={`hero-slide ${i === index ? 'active' : ''}`}
          style={{ backgroundImage: `url(${img})` }}
        />
      ))}
    <div className='hero-darken' />
      <div className="hero-overlay">
        <h1>Tervetuloa lähiluontoon</h1>
        <p>Oulun seudun luontoseura kokoaa kaiken ikäiset ihmiset yhteen retkeilemään, oppimaan ja vaalimaan lähiluontoa. Yhdessä nautimme luonnon rauhasta ja edistämme kestävää luontosuhdetta.</p>
      </div>
    </section>
  );
}

export default Banner;