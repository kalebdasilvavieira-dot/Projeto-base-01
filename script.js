// HERO
document.getElementById("titulo").textContent = CONFIG.hero.titulo;
document.getElementById("frase").textContent = CONFIG.hero.frase;

// CARTA
document.getElementById("textoCarta").textContent = CONFIG.carta;

// GALERIA
const gallery = document.getElementById("gallery");

CONFIG.galeria.forEach((foto) => {

    const img = document.createElement("img");

    img.src = foto;

    img.loading = "lazy";

    img.onclick = () => {
        window.open(foto, "_blank");
    };

    gallery.appendChild(img);

});

// MÚSICA
const music = document.getElementById("music");

music.src = CONFIG.musica;

music.loop = true;

// BOTÃO COMEÇAR

document.getElementById("start").onclick = () => {

    music.play().catch(() => {});

    document.getElementById("galeria").scrollIntoView({
        behavior:"smooth"
    });

};

// RECOMEÇAR

document.getElementById("restart").onclick = () => {

    window.scrollTo({
        top:0,
        behavior:"smooth"
    });

};

// TÍTULO

document.title = CONFIG.hero.titulo + " ❤️";
const hearts = document.querySelector(".hearts");

setInterval(() => {
    const heart = document.createElement("div");

    heart.className = "heart";
    heart.innerHTML = "❤";

    heart.style.left = Math.random() * 100 + "%";
    heart.style.animationDuration = (8 + Math.random() * 5) + "s";
    heart.style.fontSize = (12 + Math.random() * 12) + "px";

    hearts.appendChild(heart);

    setTimeout(() => heart.remove(),13000);

},1200);
window.addEventListener("load", () => {
    setTimeout(() => {
        document.getElementById("loading").classList.add("hide");
    }, 1800);
});
function atualizarContador() {
    const inicio = new Date(CONFIG.data.inicio);
    const agora = new Date();

    const diferenca = agora - inicio;

    const dias = Math.floor(diferenca / (1000 * 60 * 60 * 24));
    const horas = Math.floor((diferenca / (1000 * 60 * 60)) % 24);
    const minutos = Math.floor((diferenca / (1000 * 60)) % 60);
    const segundos = Math.floor((diferenca / 1000) % 60);

    document.getElementById("contador").innerHTML =
        `❤️ ${dias} dias ${horas}h ${minutos}min ${segundos}s`;
}

atualizarContador();
setInterval(atualizarContador, 1000);