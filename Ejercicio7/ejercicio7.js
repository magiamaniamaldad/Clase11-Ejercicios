// Función que realiza la operación
function calcular(num1, num2, operacion) {
  switch (operacion.toLowerCase()) {
    case "suma":
      return num1 + num2;
    case "resta":
      return num1 - num2;
    case "multiplicación":
    case "multiplicacion":
      return num1 * num2;
    case "división":
    case "division":
      if (num2 === 0) return "Error: No se puede dividir por 0 ❌";
      return num1 / num2;
    default:
      return "Operación no válida. Ingresa suma, resta, multiplicación o división ❌";
  }
}

// Función para pedir datos al usuario
function pedirDatos() {
  let input1 = prompt("Ingresa el primer número:");
  let input2 = prompt("Ingresa el segundo número:");
  let operacion = prompt("Ingresa la operación (suma, resta, multiplicación, división):");

  let num1 = Number(input1);
  let num2 = Number(input2);

  if (isNaN(num1) || isNaN(num2)) {
    alert("Por favor, ingresa números válidos ❌");
    return;
  }

  let resultado = calcular(num1, num2, operacion);

  document.getElementById("resultado").innerHTML = `<p>Resultado: ${resultado}</p>`;
}

// Event listener para el botón
document.getElementById("calcularBtn").addEventListener("click", pedirDatos);
