class Header {
  constructor(page) {
    this.page = page;
    this.cartBadge = page.getByTestId('cart-badge');
    this.cartLink = page.getByTestId('shopping-cart-link');
  }

  async openCart() {
    await this.cartLink.click();
  }
}

module.exports = { Header };
