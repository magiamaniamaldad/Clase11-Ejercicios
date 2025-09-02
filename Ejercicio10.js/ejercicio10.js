// Función principal del juego
function adivinaNumero() {
  const contenedor = document.getElementById("resultado");
  const numeroSecreto = Math.floor(Math.random() * 10) + 1; // número entre 1 y 10
  let contenido = "<h2>Adivina el número (1 a 10)</h2>";
  let acertado = false;

  for (let intento = 1; intento <= 3; intento++) {
    let input = prompt(`Intento ${intento} de 3: Ingresa tu número:`);
    let numero = Number(input);

    if (isNaN(numero) || numero < 1 || numero > 10) {
      alert("Por favor, ingresa un número válido entre 1 y 10 ❌");
      intento--; // no contar intento inválido
      continue;
    }

    if (numero === numeroSecreto) {
      contenido += `<p>¡Felicidades! Adivinaste el número ${numeroSecreto} en el intento ${intento} ✅</p>`;
      acertado = true;
      break; // terminamos el juego si acierta
    } else {
      contenido += `<p>Intento ${intento}: ${numero} no es el número secreto ❌</p>`;
    }
  }

  if (!acertado) {
    contenido += `<p>Lo siento, no adivinaste. El número secreto era ${numeroSecreto} 😢</p>`;
  }

  contenedor.innerHTML = contenido;
}

// Event listener para el botón
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("adivinarBtn").addEventListener("click", adivinaNumero);
});
