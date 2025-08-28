import React, { useState } from 'react';
import supabase from '../../supabaseClients'; // Importando o cliente Supabase
import '../../Style/Style.css';
import { Link } from 'react-router-dom';
import logoHistoryCar from '../../Style/img/image-Photoroom.png';


const Login = () => {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  const handleLogin = async (event) => {
    event.preventDefault();

    try {
      const { user, error } = await supabase.auth.signInWithPassword({
        email,
        password: senha,
      });

      if (error) throw error;

      console.log('Usuário logado:', user);
      alert('Login realizado com sucesso!');
    } catch (error) {
      console.error('Erro ao fazer login:', error.message);
      alert('Erro ao fazer login: ' + error.message);
    }
  };

  return (
    <main className="login-container">
      <section className="login-box">
        <div className="logo-container">
          <Link to='/'><img src={logoHistoryCar} alt="Logo HistoryCar" /></Link>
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
          Não tem conta? <a href="/cadastro">Cadastre-se</a>
        </p>
      </section>
    </main>
  );
};

export default Login;
