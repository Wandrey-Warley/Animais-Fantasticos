import AnimaNumeros from './animaNumeros.js';

export default function fetchAnimais(url, target) {
  // Só funciona em navegadores com fetch e MutationObserver.
  // Cria a div com as informações de uma espécie
  // com o total de animais
  function createAnimal(animal) {
    const div = document.createElement('div');
    div.classList.add('numero-animal');
    div.innerHTML = `<h3>${animal.Especie}</h3>
    <span data-numero>${animal.Total}</span>`;
    return div;
  }

  const numerosGrid = document.querySelector(target);
  function preencherAnimais(animal) {
    // Sem o container de números na página, não há onde inserir os dados.
    if (!numerosGrid) return;
    const divAnimal = createAnimal(animal);
    numerosGrid.appendChild(divAnimal);
  }

  function animaAnimaisNumero() {
    const animaNumeros = new AnimaNumeros('[data-numero]', '.numeros', 'ativo');
    animaNumeros.init();
  }

  // Puxa os animais de um JSON
  async function criarAnimais() {
    try {
      const animaisResponse = await fetch(url);
      const animaisJson = await animaisResponse.json();

      animaisJson.forEach((animal) => preencherAnimais(animal));
      animaAnimaisNumero();
    } catch (erro) {
      console.error(erro);
    }
  }

  return criarAnimais();
}
