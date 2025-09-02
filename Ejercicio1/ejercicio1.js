// Función para analizar un número
function analizarNumero(numero) {
  if (numero > 0) {
    return "El número es positivo 👍";
  } else if (numero < 0) {
    return "El número es negativo 👎";
  } else {
    return "El número es cero ⚪";
  }
}

// Función para pedir al usuario el número
function pedirNumero() {
  let input = prompt("Ingresa un número:");
  let numero = Number(input);

  if (isNaN(numero)) {
    alert("Eso no es un número válido ❌");
    return; // Salimos si no es un número
  }

  let resultado = analizarNumero(numero);
  alert(resultado);
}

// Event listener para el botón
document.getElementById("analizarBtn").addEventListener("click", pedirNumero);
