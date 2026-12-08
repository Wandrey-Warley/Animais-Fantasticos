export default function fetchBtc(linkUrl, target) {
  const url = linkUrl;
  const btcPreco = document.querySelector(target);

  // Busca a cotação na API da blockchain.info e escreve no elemento alvo.
  async function initfetchBtc() {
    try {
      const promise = await fetch(url);
      const btc = await promise.json();
      // Mostra quantos BTC dá para comprar com R$ 200 (cotação de compra).
      btcPreco.innerText = `${btc.BRL.symbol} ${(200 / btc.BRL.buy).toFixed(6)}`;
    } catch (erro) {
      console.error(erro);
    }
  }
  if (url && btcPreco) {
    initfetchBtc();
  }
}
