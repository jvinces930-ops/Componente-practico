import { useState } from "react";

function Hero() {
  const [texto, setTexto] = useState("Bienvenido a nuestra Landing Page");
  const [mostrar, setMostrar] = useState(false);
  const [contador, setContador] = useState(0);

  return (
    <section className="hero">
      <h1>{texto}</h1>

      <button
        onClick={() => setTexto("Gracias por visitar nuestra página")}
      >
        Cambiar texto
      </button>

      <br /><br />

      <button
        onClick={() => setMostrar(!mostrar)}
      >
        Mostrar/Ocultar información
      </button>

      {mostrar && (
        <p>
          Somos una empresa dedicada a ofrecer soluciones tecnológicas.
        </p>
      )}

      <br /><br />

      <button
        onClick={() => setContador(contador + 1)}
      >
        Me gusta 👍
      </button>

      <p>Total de clics: {contador}</p>
    </section>
  );
}

export default Hero;