// cypress/e2e/login.spec.js
import LoginPage from '../pages/LoginPage';
import InventoryPage from '../pages/InventoryPage';

describe('Sauce Demo - Login scenarios', () => {
  it('should show error for invalid credentials', () => {
    LoginPage.visit();
    LoginPage.login('invalid_user', 'bad_password');

    // assert error visible
    LoginPage.errorMessage()
      .should('be.visible')
      .and('contain.text', 'Username and password do not match'); // fallback: assert it contains 'Epic sadface' or other text

    // also assert URL still on login
    cy.url().should('eq', Cypress.config().baseUrl + '/');
  });

  it('should login successfully with valid credentials and validate homepage', () => {
    // custom command usage
    cy.login('standard_user', 'secret_sauce');

    // validate inventory page loaded
    InventoryPage.pageTitle().should('exist').and('contain.text', 'Products');
    InventoryPage.inventoryItems().should('have.length.greaterThan', 0);
  });
});
