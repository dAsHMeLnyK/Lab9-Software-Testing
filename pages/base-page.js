export class BasePage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
  }

  get path() { return '/'; }

  async goto() {
    return this.page.goto(this.path, { waitUntil: 'networkidle' });
  }

  title() { return this.page.title(); }
}