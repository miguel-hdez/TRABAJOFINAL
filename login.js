document.getElementById("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const mensaje = document.getElementById("loginMessage");

  try {
    const respuesta = await fetch("https://reqres.in/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    if (respuesta.ok) {
      const data = await respuesta.json();
      localStorage.setItem("token", data.token);
      mensaje.textContent = "Inicio de sesión exitoso ✔";
      mensaje.style.color = "green";

      // Redirigir a la tienda después de 1.5 segundos
      setTimeout(() => {
        window.location.href = "pagina.html";
      }, 1500);
    } else {
      mensaje.textContent = "Credenciales incorrectas ❌";
      mensaje.style.color = "red";
    }
  } catch (error) {
    mensaje.textContent = "Error al conectar con el servidor.";
  }
});
