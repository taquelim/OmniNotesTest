import NotesListPage from './NotesListPage.js';

/** Settings of the app. */
class SettingsPage {
  private option(name: string) { return $(`android=new UiSelector().text("${name}")`); }

  async tapRequestPasswordOnAccess(): Promise<void> {
    await this.option('Data').click();
    await this.option('Request password on access').click();
  }

  /** Goes back from Settings > Data to the list of notes. */
  async leaveData(): Promise<void> {
    await this.option('Request password on access').waitForDisplayed();
    await driver.back();
    await this.option('Data').waitForDisplayed();
    await driver.back();
    await NotesListPage.closeSideMenu();
  }
}

export default new SettingsPage();
