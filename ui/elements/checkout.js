// ============================================================
//  elements/checkout.js
//  Seletores das 3 telas do checkout:
//    1. Seus dados  (/checkout-step-one.html)
//    2. Resumo      (/checkout-step-two.html)
//    3. Concluído   (/checkout-complete.html)
//  Conferidos direto no site (atributo data-test).
//  ============================================================

const CHECKOUT = {
  // Título da tela atual ("Checkout: Your Information", "Checkout: Overview"...).
  // Usamos o título para saber em qual etapa estamos, porque o site muda
  // a URL ANTES de desenhar a tela nova.
  title: '[data-test="title"]',

  // --- Etapa 1: dados do cliente ---
  firstName: '[data-test="firstName"]',
  lastName: '[data-test="lastName"]',
  postalCode: '[data-test="postalCode"]',
  continueButton: '[data-test="continue"]',
  cancelButton: '[data-test="cancel"]',
  errorMessage: '[data-test="error"]',

  // --- Etapa 2: resumo do pedido ---
  item: '[data-test="inventory-item"]',
  subtotal: '[data-test="subtotal-label"]',
  total: '[data-test="total-label"]',
  finishButton: '[data-test="finish"]',

  // --- Etapa 3: pedido concluído ---
  completeHeader: '[data-test="complete-header"]',
  completeText: '[data-test="complete-text"]',
  backToProducts: '[data-test="back-to-products"]',
};

module.exports = { CHECKOUT };
