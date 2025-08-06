function clickDuvidas() {
  const itemList = document.querySelectorAll(".js-perguntas dt");
  function ativo() {
    this.classList.toggle("ativo");
    this.nextElementSibling.classList.toggle("ativo");
  }
  itemList.forEach((item) => {
    item.addEventListener("click", ativo);
  });
}
clickDuvidas();

function clickLinks() {
  const toggle = document.getElementById("menu-toggle");
  const menu = document.getElementById("menu");
  const links = document.querySelectorAll(".items a");
  toggle.addEventListener("click", () => {
    menu.classList.toggle("ativo");
    toggle.classList.toggle("ativo");
  });
  function removerClass() {
    menu.classList.remove("ativo");
    toggle.classList.remove("ativo");
  }
  links.forEach((item) => {
    item.addEventListener("click", removerClass);
  });
}
clickLinks();

function scrollSuave() {
  const linksInternos = document.querySelectorAll('a[href^="#"]');
  function scrollToSection(event) {
    event.preventDefault();
    const href = event.currentTarget.getAttribute("href");
    const section = document.querySelector(href);
    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }
  linksInternos.forEach((link) => {
    link.addEventListener("click", scrollToSection);
  });
}
scrollSuave();

const sections = document.querySelectorAll(".js-scroll");
const windowMetade = window.innerHeight * 0.6;

function animaScroll() {
  sections.forEach((section) => {
    const sectionTop = section.getBoundingClientRect().top;
    const sectionVisible = sectionTop - windowMetade < 0;
    if (sectionVisible) {
      section.classList.add("ativo");
    } else {
      section.classList.remove("ativo");
    }
  });
}
animaScroll();
window.addEventListener("scroll", animaScroll);
