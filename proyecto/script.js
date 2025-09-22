const cupula = document.getElementById("cupula");
const particlesContainer = document.getElementById("particles");

let polenActivo = false;
let polenInterval = null;

cupula.addEventListener("click", () => {
  cupula.classList.add("levantar");
  if (!polenActivo) {
    polenActivo = true;
    iniciarPolen();
  }
});

function iniciarPolen() {
  polenInterval = setInterval(() => {
    crearParticulaPolenLateral();
    crearParticulaPolenIzquierda();
  }, 40); // más partículas, cada 40ms
}

function crearParticulaPolen() {
  const p = document.createElement("div");
  p.className = "particle";
  const flor = document.querySelector('.imagen');
  const wrapper = document.querySelector('.flower__wrapper');
  const florRect = flor.getBoundingClientRect();
  const wrapperRect = wrapper.getBoundingClientRect();
  const xFlor = florRect.left + florRect.width / 2 - wrapperRect.left;
  const yFlor = florRect.bottom - wrapperRect.top - 10;

  p.style.left = xFlor + "px";
  p.style.bottom = (wrapperRect.height - yFlor) + "px";

  const angulo = Math.random() * 2 * Math.PI;
  const distancia = 220 + Math.random() * 600;
  const x = Math.cos(angulo) * distancia + "px";
  const y = -60 - Math.random() * 400 + "px";

  p.style.setProperty("--x", x);
  p.style.setProperty("--y", y);

  particlesContainer.appendChild(p);
  setTimeout(() => p.remove(), 4200);
}

function crearParticulaPolenLateral() {
  const p = document.createElement("div");
  p.className = "particle";
  const flor = document.querySelector('.imagen');
  const wrapper = document.querySelector('.flower__wrapper');
  const florRect = flor.getBoundingClientRect();
  const wrapperRect = wrapper.getBoundingClientRect();
  const xFlor = florRect.left - wrapperRect.left + 8;
  const yFlor = florRect.bottom - wrapperRect.top - 10;

  p.style.left = xFlor + "px";
  p.style.bottom = (wrapperRect.height - yFlor) + "px";

  const angulo = Math.random() * Math.PI * 1.3 + Math.PI * 0.2;
  const distancia = 220 + Math.random() * 600;
  const x = Math.cos(angulo) * distancia + "px";
  const y = -60 - Math.random() * 400 + "px";

  p.style.setProperty("--x", x);
  p.style.setProperty("--y", y);

  particlesContainer.appendChild(p);
  setTimeout(() => p.remove(), 4200);
}

function crearParticulaPolenDerecha() {
  const p = document.createElement("div");
  p.className = "particle";
  const flor = document.querySelector('.imagen');
  const wrapper = document.querySelector('.flower__wrapper');
  const florRect = flor.getBoundingClientRect();
  const wrapperRect = wrapper.getBoundingClientRect();
  const xFlor = florRect.left - wrapperRect.left + florRect.width - 8;
  const yFlor = florRect.bottom - wrapperRect.top - 10;

  p.style.left = xFlor + "px";
  p.style.bottom = (wrapperRect.height - yFlor) + "px";

  const angulo = Math.random() * Math.PI * 1.3 - Math.PI * 0.5;
  const distancia = 220 + Math.random() * 600;
  const x = Math.cos(angulo) * distancia + "px";
  const y = -60 - Math.random() * 400 + "px";

  p.style.setProperty("--x", x);
  p.style.setProperty("--y", y);

  particlesContainer.appendChild(p);
  setTimeout(() => p.remove(), 4200);
}

function crearParticulaPolenIzquierda() {
  const p = document.createElement("div");
  p.className = "particle";
  const flor = document.querySelector('.imagen');
  const wrapper = document.querySelector('.flower__wrapper');
  const florRect = flor.getBoundingClientRect();
  const wrapperRect = wrapper.getBoundingClientRect();
  const xFlor = florRect.left - wrapperRect.left;
  const yFlor = florRect.bottom - wrapperRect.top - 10;

  p.style.left = xFlor + "px";
  p.style.bottom = (wrapperRect.height - yFlor) + "px";

  const angulo = Math.random() * Math.PI * 1.1 + Math.PI * 0.3;
  const distancia = 220 + Math.random() * 600;
  const x = Math.cos(angulo) * distancia + "px";
  const y = -60 - Math.random() * 400 + "px";

  p.style.setProperty("--x", x);
  p.style.setProperty("--y", y);

  particlesContainer.appendChild(p);
  setTimeout(() => p.remove(), 4200);
}