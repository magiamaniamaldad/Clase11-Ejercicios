// Función que determina si un número es par o impar
function esParOImpar(numero) {
  if (numero % 2 === 0) {
    return `El número ${numero} es par (divisible por 2) ✅`;
  } else {
    return `El número ${numero} es impar (no divisible por 2) ⚡`;
  }
}

// Función para pedir al usuario el número
function pedirNumero() {
  let input = prompt("Ingresa un número:");
  let numero = Number(input);

  if (isNaN(numero)) {
    alert("Eso no es un número válido ❌");
    return;
  }

  let resultado = esParOImpar(numero);
  alert(resultado);
}

// Event listener para el botón
document.getElementById("parImparBtn").addEventListener("click", pedirNumero);
