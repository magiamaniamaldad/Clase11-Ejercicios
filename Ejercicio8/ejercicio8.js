function mostrarMultiplos(numero) {
  const contenedor = document.getElementById("resultado");

  // Construimos todo el contenido en una variable
  let contenido = `<h2>Múltiplos de ${numero} entre 1 y 100:</h2>`;
  let multiplos = [];

  for (let i = 1; i <= 100; i++) {
    if (i % numero === 0) {
      multiplos.push(i);
    }
  }

  contenido += `<p>${multiplos.join(", ")}</p>`;

  // Asignamos el contenido
  contenedor.innerHTML = contenido;
}

function pedirNumero() {
  let input = prompt("Ingresa un número entero positivo:");
  let numero = Number(input);

  if (isNaN(numero) || numero <= 0 || !Number.isInteger(numero)) {
    alert("Por favor, ingresa un número entero positivo válido ❌");
    return;
  }

  mostrarMultiplos(numero);
}

// Esperamos a que el DOM esté listo
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("multiplosBtn").addEventListener("click", pedirNumero);
});
