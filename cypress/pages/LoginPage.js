// cypress/pages/LoginPage.js
class LoginPage {
  visit() {
    cy.visit('/');
  }

  usernameInput() {
    return cy.get('#user-name');
  }

  passwordInput() {
    return cy.get('#password');
  }

  loginButton() {
    return cy.get('#login-button');
  }

  errorMessage() {
    // error has class .error-message-container; adjust if site changes
    return cy.get('[data-test="error"] , .error-message-container').first();
  }

  login(username, password) {
    this.usernameInput().clear().type(username);
    this.passwordInput().clear().type(password);
    this.loginButton().click();
  }
}

export default new LoginPage();
