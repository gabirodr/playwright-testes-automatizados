// ============================================================
//  pages/checkoutPage.js
//  Classe que representa as 3 telas do checkout.
//
//  Ações: preencher os dados, continuar, finalizar.
//  Verificações: ficam no teste (.spec.js), com expect.
//  Esta classe só devolve "locators" para o teste conferir.
//  ============================================================

const { CHECKOUT } = require('../elements/checkout');

class CheckoutPage {
  constructor(page) {
    this.page = page;
  }

  // ----- Ações -----

  /**
   * Preenche os dados do cliente (etapa 1).
   * Preenche só os campos informados, o que permite testar formulário incompleto.
   * @param {{firstName?: string, lastName?: string, postalCode?: string}} customer
   */
  async fillCustomerInfo({ firstName, lastName, postalCode }) {
    if (firstName !== undefined) {
      await this.page.locator(CHECKOUT.firstName).fill(firstName);
    }
    if (lastName !== undefined) {
      await this.page.locator(CHECKOUT.lastName).fill(lastName);
    }
    if (postalCode !== undefined) {
      await this.page.locator(CHECKOUT.postalCode).fill(postalCode);
    }
  }

  /** Clica em "Continue" (vai da etapa 1 para o resumo). */
  async continue() {
    await this.page.locator(CHECKOUT.continueButton).click();
  }

  /** Clica em "Cancel" (volta da etapa 1 para o carrinho). */
  async cancel() {
    await this.page.locator(CHECKOUT.cancelButton).click();
  }

  /** Clica em "Finish" (conclui o pedido no resumo). */
  async finish() {
    await this.page.locator(CHECKOUT.finishButton).click();
  }

  // ----- Locators (o teste decide o que verificar) -----

  /** Título da tela atual. Serve para confirmar em qual etapa estamos. */
  title() {
    return this.page.locator(CHECKOUT.title);
  }

  /** Mensagem de erro de validação do formulário. */
  errorMessage() {
    return this.page.locator(CHECKOUT.errorMessage);
  }

  /** Itens listados no resumo do pedido. */
  items() {
    return this.page.locator(CHECKOUT.item);
  }

  /** Linha "Item total: $..." do resumo. */
  subtotal() {
    return this.page.locator(CHECKOUT.subtotal);
  }

  /** Cabeçalho da tela final ("Thank you for your order!"). */
  completeHeader() {
    return this.page.locator(CHECKOUT.completeHeader);
  }
}

module.exports = { CheckoutPage };
