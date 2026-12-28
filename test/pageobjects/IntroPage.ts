import { byId } from '../support/selectors.js';

/** Tour shown the first time the app opens. It has six slides and "back" does not close it. */
class IntroPage {
  private get nextButton() { return $(byId('next')); }
  private get doneButton() { return $(byId('done')); }

  async skip(): Promise<void> {
    for (let slide = 1; slide < 6; slide++) {
      await this.nextButton.click();
    }
    await this.doneButton.click();
  }
}

export default new IntroPage();
