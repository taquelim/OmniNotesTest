import { APP_ID, byId, byIdAndText } from '../support/selectors.js';
import { tapToolbarButton } from '../support/ui.js';

/** Main screen: the list of notes, with the side menu that switches between sections. */
class NotesListPage {
  private get addButton() { return $(byId('fab_expand_menu_button')); }
  private get textNoteButton() { return $(byId('fab_note')); }
  private get checklistButton() { return $(byId('fab_checklist')); }
  private get searchButton() { return $(byId('menu_search')); }
  private get searchField() { return $(byId('search_src_text')); }
  private get sideMenuButton() { return $('~drawer open'); }
  private get settingsOption() { return $(byId('settings')); }

  get noteTitles() { return $$(byId('note_title')); }
  get noteDate() { return $(byId('note_date')); }
  get emptyMessage() { return $(byId('empty_list')); }
  get searchSummary() { return $(byId('search_query')); }

  noteTitle(title: string) { return $(byIdAndText('note_title', title)); }
  noteContent(content: string) { return $(byIdAndText('note_content', content)); }

  async waitUntilOpen(): Promise<void> {
    await this.addButton.waitForDisplayed();
  }

  async startTextNote(): Promise<void> {
    await this.addButton.click();
    await this.textNoteButton.click();
  }

  async startChecklist(): Promise<void> {
    await this.addButton.click();
    await this.checklistButton.click();
  }

  async openNote(title: string): Promise<void> {
    await this.noteTitle(title).click();
  }

  async search(text: string): Promise<void> {
    await tapToolbarButton(this.searchButton, this.searchField);
    await this.searchField.setValue(text);
    await driver.pressKeyCode(66); // Enter
    await this.searchSummary.waitForDisplayed();
  }

  /** Opens a section of the side menu: Notes, Archive, Reminders, Trash or a category. */
  async openSection(name: string): Promise<void> {
    await tapToolbarButton(this.sideMenuButton, this.settingsOption);
    await $(byIdAndText('title', name)).click();
    await $(
      `android=new UiSelector().resourceId("${APP_ID}:id/toolbar").childSelector(new UiSelector().text("${name}"))`,
    ).waitForDisplayed();
  }

  async openSettings(): Promise<void> {
    await tapToolbarButton(this.sideMenuButton, this.settingsOption);
    await this.settingsOption.click();
  }

  /** The side menu is still open when we come back from the settings. */
  async closeSideMenu(): Promise<void> {
    await this.settingsOption.waitForDisplayed();
    await driver.back();
    await this.settingsOption.waitForDisplayed({ reverse: true });
  }
}

export default new NotesListPage();
