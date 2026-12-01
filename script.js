/*
 * CONFIGURAÇÃO DO PRODUTO
 * Antes de publicar, substitua o texto abaixo pelo link de checkout gerado na Kiwify.
 * Exemplo: const CHECKOUT_URL = 'https://pay.kiwify.com.br/SEU-CODIGO';
 */
const CHECKOUT_URL = 'https://pay.kiwify.com.br/FxTckBx';

// Atualiza o ano do rodapé.
document.getElementById('year').textContent = new Date().getFullYear();

// Menu compacto para telas menores.
const menuToggle = document.querySelector('.menu-toggle');
const mobileNav = document.querySelector('.mobile-nav');

menuToggle?.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Abrir menu' : 'Fechar menu');
  mobileNav?.classList.toggle('is-open', !isOpen);
});

mobileNav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mobileNav.classList.remove('is-open');
    menuToggle?.setAttribute('aria-expanded', 'false');
    menuToggle?.setAttribute('aria-label', 'Abrir menu');
  });
});

// Todos os botões de compra usam o mesmo endereço de checkout.
const checkoutLinks = document.querySelectorAll('.checkout-link');
const checkoutConfigured = /^https:\/\//i.test(CHECKOUT_URL) && !CHECKOUT_URL.includes('COLE_AQUI');

checkoutLinks.forEach((link) => {
  if (checkoutConfigured) {
    link.href = CHECKOUT_URL;
  } else {
    link.href = '#oferta';
    link.addEventListener('click', (event) => {
      event.preventDefault();
      alert('O link de pagamento ainda não foi configurado. Abra o arquivo script.js e substitua CHECKOUT_URL pelo seu link da Kiwify.');
    });
  }
});
