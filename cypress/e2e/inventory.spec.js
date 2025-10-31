// cypress/e2e/inventory.spec.js
import InventoryPage from '../pages/InventoryPage';
import ProductPage from '../pages/ProductPage';

describe('Inventory and Product pages', () => {
  beforeEach(() => {
    cy.login('standard_user', 'secret_sauce');
    cy.url().should('include', '/inventory.html');
  });

  it('should open a product detail and validate information', () => {
    // open first product
    InventoryPage.productTitle(0).then(($el) => {
      const productName = $el.text();
      // click product
      InventoryPage.openProductByName(productName);

      // confirm product page title
      ProductPage.title().should('contain.text', productName);
      ProductPage.description().should('exist');
      ProductPage.price().should('match', /^\$/).and('exist'); // price shows with $
    });
  });

  it('should add product to cart and check cart icon updates', () => {
    // add first product to cart from inventory
    InventoryPage.inventoryItems().eq(0).find('button').contains(/add to cart|add to cart/i).click();

    // cart badge exists and has quantity 1
    cy.get('.shopping_cart_badge').should('be.visible').and('contain.text', '1');
  });
});
