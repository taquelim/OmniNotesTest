import { byId } from '../support/selectors.js';
import { hideKeyboard } from '../support/ui.js';

/** Screen where the password that protects locked notes is created. */
class PasswordPage {
  get password() { return $(byId('password')); }
  private get passwordConfirmation() { return $(byId('password_check')); }
  private get question() { return $(byId('question')); }
  private get answer() { return $(byId('answer')); }
  private get answerConfirmation() { return $(byId('answer_check')); }
  private get okButton() { return $(byId('password_confirm')); }

  async createPassword(password: string, confirmation = password): Promise<void> {
    await this.password.setValue(password);
    await this.passwordConfirmation.setValue(confirmation);
    await this.question.setValue('Name of my first pet?');
    await this.answer.setValue('Rex');
    await this.answerConfirmation.setValue('Rex');
    await hideKeyboard();
    await this.okButton.click();
  }
}

export default new PasswordPage();
