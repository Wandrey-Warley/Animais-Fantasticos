// Debounce: espera o usuário parar de disparar o evento (ex.: scroll)
// por `delay` ms antes de rodar o callback — evita rodar a cada pixel.
export default function debounce(callback, delay) {
  let timer;
  return (...args) => {
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => {
      callback(...args);
      timer = null;
    }, delay);
  };
}
