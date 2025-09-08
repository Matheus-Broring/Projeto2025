import React, { useState, useEffect } from 'react';
import supabase from '../../supabaseClients';
import '../../Style/Style.css';
import { Link } from 'react-router-dom';
import logoHistoryCar from '../../Style/img/image-Photoroom.png';
import logobranco from '../../Style/img/image-Photoroom - Copia.png'

const Login = () => {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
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

  const handleLogin = async (event) => {
    event.preventDefault();
    try {
      const { user, error } = await supabase.auth.signInWithPassword({
        email,
        password: senha,
      });
      if (error) throw error;
      alert('Login realizado com sucesso!');
    } catch (error) {
      alert('Erro ao fazer login: ' + error.message);
    }
  };

  return (
    <main className="login-container">
      <div className="dark-mode-toggle">
        <label className="switch">
          <input type="checkbox" checked={isDark} onChange={handleDarkModeToggle} />
          <span className="slider"></span>
        </label>
      </div>
      <section className="login-box">
        <div className="logo-container">
          <Link to='/'><img src={isDark ? logobranco : logoHistoryCar} alt="Logo HistoryCar"  className='logo-L'/></Link>
        </div>
        <h1>Entrar no HistoryCar</h1>
        <form onSubmit={handleLogin}>
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Digite seu email"
            required
          />
          <label htmlFor="senha">Senha:</label>
          <input
            type="password"
            id="senha"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            placeholder="Digite sua senha"
            required
          />
          <button type="submit">Entrar</button>
        </form>
        <p className="signup-link">
          Não tem conta? <Link to="/cadastro">Cadastre-se</Link>
        </p>
      </section>
    </main>
  );
};

export default Login;
