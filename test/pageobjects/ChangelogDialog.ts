import { byId } from '../support/selectors.js';

/** "What's new" dialog. The app shows it once: the second time it opens after being installed. */
class ChangelogDialog {
  private get okButton() { return $(byId('md_buttonDefaultPositive')); }

  async close(): Promise<void> {
    await this.okButton.click();
  }
}

export default new ChangelogDialog();
