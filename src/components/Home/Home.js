import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../../Style/Style.css';
import mit from '../../Style/img/logomitsu sla.png';
import lupa from '../../Style/img/lupa.png';
import perfil from '../../Style/img/OIP-removebg-preview (1).png';
import logoHistoryCar from '../../Style/img/image-Photoroom.png';
import logobranco from'../../Style/img/image-Photoroom - Copia.png'
import bmwlogo from '../../Style/img/bmwlogo.png';
import vwlogo from '../../Style/img/images-removebg-preview.png';
import audiLogo from '../../Style/img/logo audi.png';
import audiLogoWhite from '../../Style/img/logo audi branco.png';
import chevroletLogo from '../../Style/img/logo chevrolet.png';
import nissanLogo from '../../Style/img/logo nissan.png';
import nissanLogoWhite from '../../Style/img/logo nissan branco.png';
import fiatLogo from '../../Style/img/logofiat.png';
import lupaB from '../../Style/img/lupa-B.png';

const Home = () => {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const temaSalvo = localStorage.getItem('dark-mode');
    if (temaSalvo === 'true') {
      document.body.classList.add('dark-mode');
      setIsDark(true);
    }
  }, []);

  const handleDarkModeToggle = () => {
    document.body.classList.toggle('dark-mode');
    const dark = document.body.classList.contains('dark-mode');
    setIsDark(dark);
    localStorage.setItem('dark-mode', dark);
  };

  return (
    <div className="home-container">
      <div className="barra"></div>

      <div className="dark-mode-toggle">
        <label className="switch">
          <input type="checkbox" checked={isDark} onChange={handleDarkModeToggle} />
          <span className="slider"></span>
        </label>
      </div>

      <div className="cards-container">
        <div className="card lupa-card" title="Pesquisar">
          <img src={isDark ? lupaB : lupa} alt="Ícone de lupa" className="icon-lupa" />
        </div>
        <div className="card perfil-card" title="Perfil">
          <Link to="/login">
            <img src={perfil} alt="Ícone de perfil" className="icon-perfil" />
          </Link>
        </div>
      </div>

      <div className="jubileu">
        <img src={isDark ? logobranco : logoHistoryCar} className="logo" alt="Logo HistoryCar" />
      </div>

      <h2 className="des">
        HistoryCar é um site para quem quer conhecer a história dos carros e das marcas que marcaram época. 
        Aqui você encontra curiosidades, a evolução dos automóveis e as origens das maiores fabricantes do mundo.
      </h2>

      <div className="carrossel">
        <div className="slides">
          <Link to="/bmw" className="slide">*/<div className="slide"><img src={bmwlogo} alt="BMW" /></div></Link>
          <div className="slide"><img src={vwlogo} alt="VW" /></div>
          <div className="slide"><img src={isDark ? audiLogoWhite : audiLogo} alt="Audi" /></div>
          <div className="slide"><img src={chevroletLogo} alt="Chevrolet" /></div>
          <div className="slide"><img src={isDark ? nissanLogoWhite : nissanLogo} alt="Nissan" /></div>
          <div className="slide"><img src={fiatLogo} alt="Fiat" /></div>
          <div className="slide"><img src={mit} alt="Mitsubishi" /></div>
          <div className="slide"><img src={bmwlogo} alt="BMW" /></div>
          <div className="slide"><img src={vwlogo} alt="VW" /></div>
          <div className="slide"><img src={isDark ? audiLogoWhite : audiLogo} alt="Audi" /></div>
          <div className="slide"><img src={chevroletLogo} alt="Chevrolet" /></div>
          <div className="slide"><img src={isDark ? nissanLogoWhite : nissanLogo} alt="Nissan" /></div>
          <div className="slide"><img src={fiatLogo} alt="Fiat" /></div>
          <div className="slide"><img src={mit} alt="Mitsubishi" /></div>
        </div>
      </div>
    </div>
  );
};

export default Home;