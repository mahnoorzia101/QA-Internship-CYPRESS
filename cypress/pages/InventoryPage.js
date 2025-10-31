// cypress/pages/InventoryPage.js
class InventoryPage {
  inventoryContainer() {
    return cy.get('.inventory_list');
  }

  inventoryItems() {
    return cy.get('.inventory_item'); // list of products
  }

  productTitle(index = 0) {
    return this.inventoryItems().eq(index).find('.inventory_item_name');
  }

  productImage(index = 0) {
    return this.inventoryItems().eq(index).find('.inventory_item_img img, .inventory_item_img');
  }

  openProductByName(name) {
    this.inventoryItems().contains('.inventory_item_name', name).click();
  }

  pageTitle() {
    return cy.get('.title');
  }
}

export default new InventoryPage();
