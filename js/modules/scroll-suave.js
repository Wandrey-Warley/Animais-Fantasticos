// Essa função cria um scroll suave ao clicar nos links do cabeçalho
export default class ScrollSuave {
  constructor(links, options) {
    this.linksInternos = document.querySelectorAll(links);

    if (options === undefined) {
      this.options = { behavior: 'smooth', block: 'start' };
    } else {
      this.options = options;
    }

    this.scrollToSection = this.scrollToSection.bind(this);
  }

  scrollToSection(event) {
    event.preventDefault();
    const href = event.currentTarget.getAttribute('href');
    // "#" sozinho ou um alvo inexistente quebrava aqui:
    // querySelector('#') lança erro e o clique morria. Sem alvo válido,
    // não há para onde rolar — só ignora o clique.
    if (!href || href === '#') return;
    const section = document.querySelector(href);
    if (section) section.scrollIntoView(this.options);
  }

  addLinkEvent() {
    this.linksInternos.forEach((link) => {
      link.addEventListener('click', this.scrollToSection);
    });
  }

  init() {
    if (this.linksInternos.length) {
      this.addLinkEvent();
    }
    return this;
  }
}
