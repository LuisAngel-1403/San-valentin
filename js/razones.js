const razones = [
  "Porque cada día contigo se siente hermoso 💗",
  "Porque contigo soy yo mismo",
  "Porque amo verte feliz 💞",
  "Porque quiero tener todo a tu lado 💗",
  "Porque eres parte de mis planes 🌸",
  "Porque amo verte reír,con esa risita hermosa que enamoras amorcito 💓",
  "Porque a tu lado quiero lograr muchas cosas y que sea junto a ti💫",
  "Y porque simplemente... te amo más de lo que las palabras pueden decir 💌"
];

let index = 0;
const razonText = document.getElementById('razon');
const nextBtn = document.getElementById('nextBtn');

function mostrarRazon() {
  if (index < razones.length) {
    razonText.style.opacity = 0;
    setTimeout(() => {
      razonText.innerText = razones[index];
      razonText.style.opacity = 1;
      index++;
    }, 500);
  } else {
    razonText.innerText = "✨ Momentos importantes amorcito ✨";
    nextBtn.style.display = "none";
    document.getElementById("btnFotos").style.display = "inline-block";

  }
}

nextBtn.addEventListener('click', mostrarRazon);
const btnFotos = document.getElementById("btnFotos");
const seccionFotos = document.getElementById("seccionFotos");

btnFotos.addEventListener("click", () => {
  razonText.style.display = "none";
  btnFotos.style.display = "none";
  seccionFotos.style.display = "block";
});

// Mostrar la primera automáticamente

mostrarRazon();
