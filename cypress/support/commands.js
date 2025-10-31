// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })

// cypress/support/commands.js
import LoginPage from '../pages/LoginPage';

Cypress.Commands.add('login', (username = 'standard_user', password = 'secret_sauce') => {
  // Use the page object to login
  LoginPage.visit();
  LoginPage.login(username, password);
});

// Add to Cart Command
Cypress.Commands.add('addFirstProductToCart', () => {
  // Wait for products to load
  cy.get('.inventory_item').should('be.visible');

  // Click "Add to cart" button of the first product
  cy.get('.inventory_item').first().find('button').click();

  // Verify cart icon shows 1 item
  cy.get('.shopping_cart_badge').should('contain', '1');
});

// Logout Command
Cypress.Commands.add('logout', () => {
  // Click the menu (burger) icon
  cy.get('#react-burger-menu-btn').click();

  // Wait for the menu to be visible and click logout
  cy.get('#logout_sidebar_link').should('be.visible').click();

  // Verify we’re back on login page
  cy.url().should('include', 'saucedemo.com');
  cy.get('#login-button').should('be.visible');
});
