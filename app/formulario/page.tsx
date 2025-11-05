"use client"; // Isso garante que o código rode no navegador

import { useState } from "react";

export default function Formulario() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    alert(`Formulário enviado!\nNome: ${nome}\nEmail: ${email}`);
    setNome("");
    setEmail("");
  };

  return (
    <main className="form-page">
      <h1>Formulário de Cadastro</h1>

      <form onSubmit={handleSubmit} className="form-container">
        <label>Nome:</label>
        <input
          type="text"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          placeholder="Digite seu nome"
          required
        />

        <label>Email:</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Digite seu e-mail"
          required
        />

        <button type="submit">Enviar</button>
      </form>
    </main>
  );
}
