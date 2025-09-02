// Función que encuentra los números pares entre inicio y fin
function encontrarPares(inicio, fin) {
  console.clear(); // Limpiamos la consola antes de mostrar resultados
  console.log(`Números pares entre ${inicio} y ${fin}:`);

  for (let i = inicio; i <= fin; i++) {
    if (i % 2 === 0) {
      console.log(i);
    }
  }
}

// Función para pedir los números al usuario
function pedirValores() {
  let inicioInput = prompt("Ingresa el número inicial:");
  let finInput = prompt("Ingresa el número final:");

  let inicio = Number(inicioInput);
  let fin = Number(finInput);

  if (isNaN(inicio) || isNaN(fin)) {
    alert("Por favor, ingresa números válidos ❌");
    return;
  }

  if (inicio > fin) {
    alert("El número inicial no puede ser mayor que el final ❌");
    return;
  }

  encontrarPares(inicio, fin);
}

// Event listener para el botón
document.getElementById("paresBtn").addEventListener("click", pedirValores);
