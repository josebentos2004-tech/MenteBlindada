/* =====================================================
   ELEMENTOS
===================================================== */

const slides = document.querySelectorAll(".slide");

const dots = document.querySelectorAll(".dot");

const currentNumber =
    document.getElementById("currentNumber");

const modal =
    document.getElementById("motivationModal");

const modalTitle =
    document.getElementById("modalTitle");

const modalText =
    document.getElementById("modalText");

const randomPhraseElement =
    document.getElementById("randomPhrase");


/* =====================================================
   CONTROLE DO SLIDE
===================================================== */

let currentSlide = 0;

let slideTimer;


/* =====================================================
   DADOS DOS PERSONAGENS
===================================================== */

const characters = [

    {

        name: "ALL MIGHT",

        phrases: [

            "Mesmo quando o medo aparecer, continue avançando. Sua força cresce a cada vez que você decide não desistir.",

            "Não espere estar pronto para começar. Comece, enfrente o desafio e torne-se mais forte durante o caminho.",

            "Um momento difícil não define quem você é. A forma como você decide reagir pode mudar tudo.",

            "Quando alguém acredita em você, use essa força para acreditar ainda mais em si mesmo."

        ]

    },


    {

        name: "BATMAN",

        phrases: [

            "Você não precisa ser invencível. Precisa apenas ser disciplinado o suficiente para levantar todas as vezes que cair.",

            "O medo pode existir sem controlar suas decisões. Encare aquilo que assusta você e avance mesmo assim.",

            "Talento ajuda, mas disciplina transforma objetivos em resultados.",

            "A escuridão de um momento não significa que seu futuro precisa permanecer nela."

        ]

    },


    {

        name: "GOJO",

        phrases: [

            "Pare de perguntar se você é capaz. Comece a descobrir até onde sua determinação pode levar você.",

            "Não diminua seu potencial para caber nas expectativas de outras pessoas.",

            "Confiança não significa nunca falhar. Significa saber que você pode aprender e continuar.",

            "Quando todos enxergarem limites, procure descobrir aquilo que ainda ninguém tentou."

        ]

    },


    {

        name: "RENGOKU",

        phrases: [

            "Proteja aquilo que acredita, mantenha sua chama acesa e avance com coragem mesmo nos dias mais difíceis.",

            "Existem dias difíceis, mas uma chama forte não depende de um céu perfeito para continuar brilhando.",

            "Faça cada dia valer a pena. Use sua energia para construir algo de que possa se orgulhar.",

            "Quando o caminho ficar difícil, lembre-se do motivo pelo qual você decidiu começar."

        ]

    }

];


/* =====================================================
   MOSTRAR SLIDE
===================================================== */

function showSlide(index) {


    /* Limites */

    if (index < 0) {

        index = slides.length - 1;

    }


    if (index >= slides.length) {

        index = 0;

    }


    /* Remover classe dos slides */

    slides.forEach(slide => {

        slide.classList.remove("active");

    });


    /* Remover classe dos pontos */

    dots.forEach(dot => {

        dot.classList.remove("active");

    });


    /* Ativar slide */

    slides[index].classList.add("active");


    /* Ativar ponto */

    dots[index].classList.add("active");


    /* Atualizar número */

    currentNumber.textContent =
        String(index + 1).padStart(2, "0");


    /* Atualizar variável */

    currentSlide = index;

}


/* =====================================================
   PRÓXIMO
===================================================== */

function nextSlide() {

    showSlide(currentSlide + 1);

    restartTimer();

}


/* =====================================================
   ANTERIOR
===================================================== */

function previousSlide() {

    showSlide(currentSlide - 1);

    restartTimer();

}


/* =====================================================
   SLIDE ESPECÍFICO
===================================================== */

function goToSlide(index) {

    showSlide(index);

    restartTimer();

}


/* =====================================================
   TIMER AUTOMÁTICO
===================================================== */

function startTimer() {

    slideTimer = setInterval(() => {

        showSlide(currentSlide + 1);

    }, 6000);

}


/* =====================================================
   REINICIAR TIMER
===================================================== */

function restartTimer() {

    clearInterval(slideTimer);

    startTimer();

}


/* =====================================================
   PAUSAR QUANDO O MOUSE ESTÁ SOBRE O HERO
===================================================== */

const hero =
    document.querySelector(".hero");


hero.addEventListener("mouseenter", () => {

    clearInterval(slideTimer);

});


hero.addEventListener("mouseleave", () => {

    startTimer();

});


/* =====================================================
   TECLADO
===================================================== */

document.addEventListener("keydown", event => {


    if (event.key === "ArrowRight") {

        nextSlide();

    }


    if (event.key === "ArrowLeft") {

        previousSlide();

    }


    if (event.key === "Escape") {

        closeMotivation();

    }

});


/* =====================================================
   FRASE ALEATÓRIA
===================================================== */

function randomPhrase() {


    /* Escolher personagem */

    const characterIndex =
        Math.floor(
            Math.random() *
            characters.length
        );


    const character =
        characters[characterIndex];


    /* Escolher frase */

    const phraseIndex =
        Math.floor(
            Math.random() *
            character.phrases.length
        );


    const phrase =
        character.phrases[phraseIndex];


    /* Mostrar na página */

    randomPhraseElement.innerHTML =

        `<strong>${character.name}</strong><br><br>
        "${phrase}"`;


    /* Ir para área */

    document
        .getElementById("motivacao")
        .scrollIntoView({
            behavior: "smooth"
        });

}


/* =====================================================
   PERSONAGEM ALEATÓRIO
===================================================== */

function randomCharacter() {

    const index =
        Math.floor(
            Math.random() *
            characters.length
        );


    goToSlide(index);


    document
        .getElementById("inicio")
        .scrollIntoView({
            behavior: "smooth"
        });

}


/* =====================================================
   MODAL
===================================================== */

function showMotivation() {


    const character =
        characters[currentSlide];


    const phraseIndex =
        Math.floor(
            Math.random() *
            character.phrases.length
        );


    modalTitle.textContent =
        character.name;


    modalText.textContent =
        `"${character.phrases[phraseIndex]}"`;


    modal.classList.add("show");

}


/* =====================================================
   FECHAR MODAL
===================================================== */

function closeMotivation() {

    modal.classList.remove("show");

}


/* =====================================================
   CLICAR FORA DO MODAL
===================================================== */

modal.addEventListener("click", event => {

    if (event.target === modal) {

        closeMotivation();

    }

});


/* =====================================================
   MENU MOBILE
===================================================== */

function toggleMenu() {

    const menu =
        document.querySelector(".menu");

    menu.classList.toggle("open");

}


/* =====================================================
   FECHAR MENU AO CLICAR
===================================================== */

document
    .querySelectorAll(".menu-link")
    .forEach(link => {

        link.addEventListener("click", () => {

            document
                .querySelector(".menu")
                .classList.remove("open");

        });

    });


/* =====================================================
   INICIAR SITE
===================================================== */

showSlide(0);

startTimer();