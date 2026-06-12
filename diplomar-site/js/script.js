```javascript
// ===================================
// SCROLL SUAVE DOS LINKS DO MENU
// ===================================

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener('click', function(e){

        e.preventDefault();

        const target = document.querySelector(this.getAttribute('href'));

        if(target){

            window.scrollTo({
                top: target.offsetTop - 90,
                behavior: 'smooth'
            });

        }

    });

});


// ===================================
// MENU ATIVO CONFORME A SEÇÃO
// ===================================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if(window.pageYOffset >= sectionTop){
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if(link.getAttribute("href") === "#" + current){
            link.classList.add("active");
        }

    });

});


// ===================================
// ANIMAÇÃO DOS CARDS AO APARECER
// ===================================

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{
    threshold: 0.2
});

document.querySelectorAll(".card").forEach(card => {

    card.classList.add("hidden");
    observer.observe(card);

});


// ===================================
// ANIMAÇÃO DOS TÍTULOS
// ===================================

document.querySelectorAll('.section-title').forEach(item => {

    item.classList.add('hidden');

    observer.observe(item);

});


// ===================================
// HEADER MENOR AO ROLAR
// ===================================

window.addEventListener("scroll", () => {

    const header = document.querySelector("header");

    if(window.scrollY > 100){

        header.style.padding = "0px";
        header.style.boxShadow = "0 5px 20px rgba(0,0,0,.15)";

    }else{

        header.style.padding = "";
        header.style.boxShadow = "none";

    }

});


// ===================================
// BOTÃO WHATSAPP COM PULSO
// ===================================

const whatsapp = document.querySelector(".whatsapp");

setInterval(() => {

    whatsapp.classList.add("pulse");

    setTimeout(() => {

        whatsapp.classList.remove("pulse");

    },1000);

},4000);


// ===================================
// EFEITO DE ENTRADA DAS SEÇÕES
// ===================================

const fadeSections = document.querySelectorAll(
'.sobre, .servicos, .galeria, .cta, .contato'
);

fadeSections.forEach(section => {

    section.classList.add("hidden");

    observer.observe(section);

});


// ===================================
// CONSOLE
// ===================================

console.log(
"%cDiplomar Formaturas",
"color:#FFC107;font-size:20px;font-weight:bold;"
);

console.log(
"Site desenvolvido para registrar conquistas e criar memórias inesquecíveis."
);
```
