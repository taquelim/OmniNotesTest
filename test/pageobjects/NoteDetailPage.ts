import { byId } from '../support/selectors.js';
import { chooseFromMenu, hideKeyboard, tapToolbarButton } from '../support/ui.js';
import NotesListPage from './NotesListPage.js';

/** Screen where a note is written and edited. */
class NoteDetailPage {
  // The app gives its back arrow the description "drawer open" on this screen too.
  private get backArrow() { return $('~drawer open'); }
  private get addButtonOfList() { return $(byId('fab_expand_menu_button')); }
  private get confirmButton() { return $(byId('md_buttonDefaultPositive')); }

  // Categories
  private get categoryButton() { return $(byId('menu_category')); }
  private get categoryName() { return $(byId('category_title')); }
  private get saveCategoryButton() { return $(byId('save')); }

  // Checklists: the app gives no ids to the items
  private get newChecklistItem() { return $('android=new UiSelector().text("New item")'); }

  // Reminders
  private get confirmReminderButton() { return $(byId('buttonPositive')); }

  get title() { return $(byId('detail_title')); }
  get content() { return $(byId('detail_content')); }
  get reminder() { return $(byId('datetime')); }

  checkboxOf(item: string) {
    return $(`//android.widget.EditText[@text="${item}"]/preceding-sibling::android.widget.CheckBox`);
  }

  async write(title: string, content: string): Promise<void> {
    await this.title.setValue(title);
    await this.content.setValue(content);
  }

  /** Leaving the screen is what saves the note: the app has no "save" button. */
  async saveAndGoBack(): Promise<void> {
    await tapToolbarButton(this.backArrow, this.addButtonOfList);
  }

  /** The list has its own "More options" button, so we first wait until the note is open. */
  private async chooseOption(option: string): Promise<void> {
    await this.title.waitForDisplayed();
    await chooseFromMenu(option);
  }

  async archive(): Promise<void> {
    await this.chooseOption('Archive');
  }

  async moveToTrash(): Promise<void> {
    await this.chooseOption('Trash');
  }

  async restoreFromTrash(): Promise<void> {
    await this.chooseOption('Restore from trash');
  }

  async deleteForever(): Promise<void> {
    await this.chooseOption('Delete');
    await this.confirmButton.click();
  }

  /** The first time a note is locked, the app asks for a new password: see PasswordPage. */
  async lock(): Promise<void> {
    await this.chooseOption('Lock');
  }

  async addToNewCategory(name: string): Promise<void> {
    await tapToolbarButton(this.categoryButton, this.confirmButton);
    await this.confirmButton.click(); // "Add category"
    await this.categoryName.setValue(name);
    await hideKeyboard();
    await this.saveCategoryButton.click();
    await this.title.waitForDisplayed();
  }

  /** Typed key by key: setValue() replaces the whole text and the app then loses the item. */
  async addChecklistItem(text: string): Promise<void> {
    await this.newChecklistItem.click();
    await driver.keys(text);
  }

  /** Accepts the date and time suggested by the app, a few minutes from now. */
  async addReminder(): Promise<void> {
    await this.reminder.click();
    await this.confirmReminderButton.click();
  }

  /** Creates a note from the list and returns to the list. */
  async createNote(title: string, content: string): Promise<void> {
    await NotesListPage.startTextNote();
    await this.write(title, content);
    await this.saveAndGoBack();
  }
}

export default new NoteDetailPage();
