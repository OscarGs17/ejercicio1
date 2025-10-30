document.getElementById("formulario").addEventListener("submit", function(event) {
  event.preventDefault(); // Evita que se recargue la página

  const nombre = document.getElementById("nombre").value.trim();
  const saludo = document.getElementById("saludo");

  if (nombre) {
    saludo.textContent = `¡Hola, ${nombre}!`;
  } else {
    saludo.textContent = "Por favor, escribe tu nombre.";
  }
});
