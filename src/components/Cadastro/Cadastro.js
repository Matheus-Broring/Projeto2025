import React, { useState, useEffect } from 'react';
import supabase from '../../supabaseClients';
import '../../Style/Style.css';
import { Link } from 'react-router-dom';
import logo from '../../Style/img/image-Photoroom.png';
import logobranco from '../../Style/img/image-Photoroom - Copia.png'

const Cadastro = () => {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmarSenha, setConfirmarSenha] = useState('');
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

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (senha !== confirmarSenha) {
      alert('As senhas não coincidem');
      return;
    }
    try {
      const { user, error } = await supabase.auth.signUp({
        email,
        password: senha,
      });
      if (error) throw error;
      alert('Cadastro realizado com sucesso! Verifique seu e-mail.');
    } catch (error) {
      alert('Erro ao cadastrar: ' + error.message);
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
          <Link to='/'><img src={isDark ? logobranco : logo} alt="Logo HistoryCar" /></Link>
        </div>
        <h1>Cadastre-se no HistoryCar</h1>
        <form onSubmit={handleSubmit}>
          <label htmlFor="nome">Nome completo:</label>
          <input
            type="text"
            id="nome"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            placeholder="Digite seu nome completo"
            required
          />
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
            placeholder="Crie uma senha"
            required
          />
          <label htmlFor="confirmar-senha">Confirmar senha:</label>
          <input
            type="password"
            id="confirmar-senha"
            value={confirmarSenha}
            onChange={(e) => setConfirmarSenha(e.target.value)}
            placeholder="Confirme sua senha"
            required
          />
          <button type="submit">Cadastrar</button>
        </form>
        <p className="signup-link">
          Já tem conta? <Link to="/login">Entrar</Link>
        </p>
      </section>
    </main>
  );
};

export default Cadastro;
