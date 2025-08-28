import '../../Style/Style.css';
import { Link } from 'react-router-dom';
import lupa from '../../Style/img/lupa.png';
import perfil from '../../Style/img/OIP-removebg-preview (1).png';
import logoHistoryCar from '../../Style/img/image-Photoroom.png';
import bmwlogo from '../../Style/img/bmwlogo.png';
import vwlogo from '../../Style/img/images-removebg-preview.png';
import audiLogo from '../../Style/img/logo audi.png';
import chevroletLogo from '../../Style/img/logo chevrolet.png';
import nissanLogo from '../../Style/img/logo nissan.png';
import fiatLogo from '../../Style/img/logofiat.png';

const Home = () => {
  return (
    <div>
      <div className="barra"></div>

      <div className="icon-container">
        <div className="icon-card">
          <img src={lupa} alt="Lupa" />
        </div>
        <div className="icon-card">
          <Link to="/login">
            <img src={perfil} alt="Perfil" />
          </Link>
        </div>
      </div>

      <div className='jubileu'>
        <img src={logoHistoryCar} className="logo" alt="Logo HistoryCar" />
      </div>

      <h2 className="des">
        HistoryCar é um site para quem quer conhecer a história dos carros e das marcas que marcaram época. 
        Aqui você encontra curiosidades, a evolução dos automóveis e as origens das maiores fabricantes do mundo.
      </h2>

      <div className="carrossel">
        <div className="slides">
          <div className="slide"><img src={bmwlogo} alt="BMW" /></div>
          <div className="slide"><img src={vwlogo} alt="VW" /></div>
          <div className="slide"><img src={audiLogo} alt="Audi" /></div>
          <div className="slide"><img src={chevroletLogo} alt="Chevrolet" /></div>
          <div className="slide"><img src={nissanLogo} alt="Nissan" /></div>
          <div className="slide"><img src={fiatLogo} alt="Fiat" /></div>
          <div className="slide"><img src={bmwlogo} alt="BMW" /></div>
          <div className="slide"><img src={vwlogo} alt="VW" /></div>
          <div className="slide"><img src={audiLogo} alt="Audi" /></div>
          <div className="slide"><img src={chevroletLogo} alt="Chevrolet" /></div>
          <div className="slide"><img src={nissanLogo} alt="Nissan" /></div>
          <div className="slide"><img src={fiatLogo} alt="Fiat" /></div>
        </div>
      </div>  
    </div>
  );
};

export default Home;
