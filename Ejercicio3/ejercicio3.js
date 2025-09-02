// Función que cuenta desde 1 hasta el número dado
function contarHasta(numero) {
  console.clear(); // Limpiamos la consola antes de imprimir
  console.log(`Contando del 1 hasta ${numero}:`);
  for (let i = 1; i <= numero; i++) {
    console.log(i);
  }
}

// Función para pedir al usuario el número
function pedirNumero() {
  let input = prompt("Ingresa un número positivo:");
  let numero = Number(input);

  if (isNaN(numero) || numero <= 0) {
    alert("Por favor, ingresa un número positivo válido ❌");
    return;
  }

  contarHasta(numero);
}

// Event listener para el botón
document.getElementById("contarBtn").addEventListener("click", pedirNumero);
