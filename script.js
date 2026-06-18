// CONTADORES

function contador(id, fim, simbolo) {
    let numero = 0;
    const elemento = document.getElementById(id);

    if (!elemento) return;

    const intervalo = setInterval(() => {
        numero++;
        elemento.innerHTML = numero + simbolo;

        if (numero >= fim) {
            clearInterval(intervalo);
        }
    }, 30);
}

window.onload = function () {
    contador("clientes", 50, "+");
    contador("projetos", 100, "+");
    contador("anos", 5, "+");
    contador("satisfacao", 98, "%");
};

// NAVBAR AO ROLAR

window.addEventListener("scroll", () => {
    const nav = document.querySelector("nav");

    if (nav) {
        if (window.scrollY > 50) {
            nav.style.background = "#081120";
        } else {
            nav.style.background = "rgba(0,0,0,.3)";
        }
    }
});

// FAQ

document.querySelectorAll(".pergunta").forEach(pergunta => {
    pergunta.addEventListener("click", () => {
        pergunta.classList.toggle("ativo");
    });
});