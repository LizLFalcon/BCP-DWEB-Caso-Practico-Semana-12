
let usuarios = [
  { username: "lizbeth", password: "1234", age: 25, email: "lizbeth@example.com" }
];

const loginSection = document.getElementById("login-section");
const registerSection = document.getElementById("register-section");
const welcomeSection = document.getElementById("welcome-section");

const loginBtn = document.getElementById("login-btn");
const registerBtn = document.getElementById("register-btn");
const getBtn = document.getElementById("get-btn");
const postBtn = document.getElementById("post-btn");

const loginMsg = document.getElementById("login-msg");
const registerMsg = document.getElementById("register-msg");
const welcomeMsg = document.getElementById("welcome-msg");
const apiResult = document.getElementById("api-result");


loginBtn.addEventListener("click", () => {
  const user = document.getElementById("login-username").value;
  const pass = document.getElementById("login-password").value;

  const encontrado = usuarios.find(u => u.username === user && u.password === pass);

  if (encontrado) {
    loginMsg.textContent = "Login exitoso ✅";
    mostrarBienvenida(encontrado.username);
  } else {
    loginMsg.textContent = "Credenciales inválidas ❌";
  }
});


registerBtn.addEventListener("click", () => {
  const user = document.getElementById("reg-username").value;
  const pass = document.getElementById("reg-password").value;
  const age = document.getElementById("reg-age").value;
  const email = document.getElementById("reg-email").value;

  if (!user || !pass) {
    registerMsg.textContent = "Usuario y contraseña son obligatorios ❌";
    return;
  }

  const existe = usuarios.find(u => u.username === user);
  if (existe) {
    registerMsg.textContent = "Ese usuario ya está registrado ❌";
    return;
  }

  usuarios.push({ username: user, password: pass, age, email });
  registerMsg.textContent = "Usuario registrado correctamente ✅";
});


function mostrarBienvenida(username) {
  loginSection.classList.add("hidden");
  registerSection.classList.add("hidden");
  welcomeSection.classList.remove("hidden");
  welcomeMsg.textContent = `Bienvenido, ${username}! 🎉`;
}

getBtn.addEventListener("click", async () => {
  apiResult.textContent = "Cargando datos...";
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts/1");
    const data = await res.json();
    apiResult.textContent = `GET: Título del post → ${data.title}`;
  } catch (err) {
    apiResult.textContent = "Error en la petición GET ❌";
  }
});


postBtn.addEventListener("click", async () => {
  apiResult.textContent = "Enviando datos...";
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: "Nuevo post", body: "Contenido de prueba", userId: 1 })
    });
    const data = await res.json();
    apiResult.textContent = `POST: Se creó el recurso con ID → ${data.id}`;
  } catch (err) {
    apiResult.textContent = "Error en la petición POST ❌";
  }
});