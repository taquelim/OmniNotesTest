import { byId } from '../support/selectors.js';

/** Dialog that asks for the password before showing something protected. */
class PasswordDialog {
  get password() { return $(byId('password_request')); }

  /** Confirms with the keyboard because the "Wrong password" bubble covers the OK button. */
  async submit(password: string): Promise<void> {
    await this.password.setValue(password);
    await driver.execute('mobile: performEditorAction', { action: 'done' });
  }

  /** The first "back" may only close the keyboard, so we repeat it until the dialog is gone. */
  async cancel(): Promise<void> {
    await this.password.waitForDisplayed();
    await browser.waitUntil(async () => {
      await driver.back();
      return !(await this.password.isDisplayed());
    });
  }
}

export default new PasswordDialog();
