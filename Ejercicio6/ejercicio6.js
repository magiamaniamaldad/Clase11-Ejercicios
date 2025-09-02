// Función que imprime la tabla en la página
function tablaMultiplicar(numero) {
  const contenedor = document.getElementById("resultado");
  contenedor.innerHTML = `<h2>Tabla de multiplicar del ${numero}:</h2>`; // encabezado

  for (let i = 1; i <= 10; i++) {
    contenedor.innerHTML += `<p>${numero} x ${i} = ${numero * i}</p>`;
  }
}

// Función para pedir al usuario el número
function pedirNumero() {
  let input = prompt("Ingresa un número para ver su tabla de multiplicar:");
  let numero = Number(input);

  if (isNaN(numero)) {
    alert("Por favor, ingresa un número válido ❌");
    return;
  }

  tablaMultiplicar(numero);
}

// Event listener para el botón
document.getElementById("tablaBtn").addEventListener("click", pedirNumero);
