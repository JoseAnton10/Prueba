document.getElementById("loginForm").addEventListener("submit", (e) => {
  e.preventDefault();

  const usuario = document.getElementById("usuario").value;
  const password = document.getElementById("password").value;

  fetch("/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ usuario, password }),
  })
    .then((res) => res.text())
    .then((data) => {
      const mensaje = document.getElementById("mensaje");
      if (data === "OK") {
        mensaje.textContent = "Login correcto";
      } else {
        mensaje.textContent = "Usuario o contraseña incorrectos";
      }
    });
});
