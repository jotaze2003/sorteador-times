import { useState } from "react";

function App() {

  const [nome, setNome] = useState("");

  const [participantes, setParticipantes] = useState([]);

  const [sorteado, setSorteado] = useState("");

  function adicionarParticipante() {

    if (nome.trim() === "") {
      alert("Digite um nome");
      return;
    }

    setParticipantes([...participantes, nome]);

    setNome("");
  }

  function sortear() {

    if (participantes.length === 0) {
      alert("Adicione participantes");
      return;
    }

    const indiceAleatorio = Math.floor(
      Math.random() * participantes.length
    );

    setSorteado(participantes[indiceAleatorio]);
  }

  return (
    <div className="container">

      <h1>Sorteador de Times ⚽</h1>

      <input
        type="text"
        placeholder="Digite um nome"
        value={nome}
        onChange={(evento) => setNome(evento.target.value)}
      />

      <button onClick={adicionarParticipante}>
        Adicionar
      </button>

      <ul>
        {participantes.map((participante, index) => (
          <li key={index}>
            {participante}
          </li>
        ))}
      </ul>

      <button onClick={sortear}>
        Sortear
      </button>

      {sorteado && (
        <h2>
          Sorteado: {sorteado}
        </h2>
      )}

    </div>
  );
}

export default App;