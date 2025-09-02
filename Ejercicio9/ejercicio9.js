// Función que hace la cuenta regresiva
function cuentaRegresiva() {
  const contenedor = document.getElementById("resultado");
  let contenido = "<h2>Cuenta regresiva:</h2>";

  for (let i = 10; i >= 0; i--) {
    contenido += `<p>${i}</p>`;
  }

  contenido += `<p>¡Despegue! 🚀</p>`;
  contenedor.innerHTML = contenido;
}

// Event listener para el botón, asegurando que el DOM esté cargado
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("despegueBtn").addEventListener("click", cuentaRegresiva);
});
