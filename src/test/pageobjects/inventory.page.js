class InventoryPage {
  get title() {
    return $('//div[@class="app_logo"]');
  }
}

module.exports = new InventoryPage();
