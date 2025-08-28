import React, { useState } from 'react';
import supabase from '../../supabaseClients';  // Importando o cliente Supabase
import '../../Style/Style.css';
import { Link } from 'react-router-dom';
import logo from '../../Style/img/image-Photoroom - Copia.png'

const Cadastro = () => {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmarSenha, setConfirmarSenha] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();

    // Verifica se as senhas coincidem
    if (senha !== confirmarSenha) {
      alert('As senhas não coincidem');
      return;
    }

    try {
      // Cadastro no Supabase
      const { user, error } = await supabase.auth.signUp({
        email,
        password: senha,
      });

      if (error) throw error;

      console.log('Usuário registrado:', user);
      alert('Cadastro realizado com sucesso! Verifisque seu e-mail.');
    } catch (error) {
      console.error('Erro ao cadastrar:', error.message);
      alert('Erro ao cadastrar: ' + error.message);
    }
  };

  return (
    <body className='body-cadastro'>
    <main className="login-container">
      <section className="login-box">
        <div className="logo-container">
          <Link to='/' ><img src={logo} alt="Logo HistoryCar" /></Link>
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
          Já tem conta? <a href="/login">Entrar</a>
        </p>
      </section>
    </main>
    </body>
  );
};

export default Cadastro;
