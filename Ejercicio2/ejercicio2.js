// Función que retorna la acción según el color
function accionSemaforo(color) {
  switch(color.toLowerCase()) { // Convertimos a minúscula para evitar errores
    case "rojo":
      return "Alto, no se puede avanzar 🚦";
    case "amarillo":
      return "Precaución, prepárate para avanzar ⚠️";
    case "verde":
      return "Avanza con seguridad ✅";
    default:
      return "Color no reconocido, ingresa rojo, amarillo o verde ❌";
  }
}

// Función para pedir al usuario el color
function pedirColor() {
  let color = prompt("Ingresa un color del semáforo (rojo, amarillo, verde):");

  if (!color) {
    alert("No ingresaste ningún color ❌");
    return;
  }

  let resultado = accionSemaforo(color);
  alert(resultado);
}

// Event listener para el botón
document.getElementById("semáforoBtn").addEventListener("click", pedirColor);
