import NoteDetailPage from '../pageobjects/NoteDetailPage.js';
import NotesListPage from '../pageobjects/NotesListPage.js';
import PasswordDialog from '../pageobjects/PasswordDialog.js';
import PasswordPage from '../pageobjects/PasswordPage.js';
import SettingsPage from '../pageobjects/SettingsPage.js';
import { openCleanApp } from '../support/app.js';
import { expectKnownBug } from '../support/knownBug.js';

const PASSWORD = 'Secret123';

/** Locks the open note with a new password and returns to the list. */
async function lockNote(): Promise<void> {
  await NoteDetailPage.lock();
  await PasswordPage.createPassword(PASSWORD);
  await NoteDetailPage.title.waitForDisplayed();
  await NoteDetailPage.saveAndGoBack();
}

describe('Password', () => {
  beforeEach(async () => {
    await openCleanApp();
    await NoteDetailPage.createNote('Bank', 'My PIN is 0000');
    await NotesListPage.openNote('Bank');
  });

  it('hides a locked note and opens it with the correct password', async () => {
    await lockNote();
    await expect(NotesListPage.noteTitle('Bank')).toBeDisplayed();
    await expect(NotesListPage.noteContent('My PIN is 0000')).not.toBeDisplayed();

    await NotesListPage.openNote('Bank');
    await PasswordDialog.submit(PASSWORD);

    await expect(NoteDetailPage.content).toHaveText('My PIN is 0000');
  });

  it('does not open a locked note with a wrong password', async () => {
    await lockNote();

    await NotesListPage.openNote('Bank');
    await PasswordDialog.submit('Wrong999');
    await expect(PasswordDialog.password).toBeDisplayed();
    await expect(NoteDetailPage.content).not.toBeDisplayed();

    // The dialog is still waiting for the correct password.
    await PasswordDialog.submit(PASSWORD);
    await expect(NoteDetailPage.content).toHaveText('My PIN is 0000');
  });

  it('does not create a password when the confirmation is different', async () => {
    await NoteDetailPage.lock();
    await PasswordPage.createPassword(PASSWORD, 'Different456');
    await expect(PasswordPage.password).toBeDisplayed();

    // The note was not locked: it opens without asking for a password.
    await driver.back();
    await NoteDetailPage.saveAndGoBack();
    await NotesListPage.openNote('Bank');
    await expect(NoteDetailPage.content).toHaveText('My PIN is 0000');
  });

  it('[known bug] still protects locked notes after cancelling "Request password on access"', async () => {
    await lockNote();

    await NotesListPage.openSettings();
    await SettingsPage.tapRequestPasswordOnAccess();
    await PasswordDialog.cancel();
    await SettingsPage.leaveData();
    await NotesListPage.openNote('Bank');

    await expectKnownBug(
      'the option stays on after its password prompt is cancelled, and locked notes open without a password.',
      () => expect(PasswordDialog.password).toBeDisplayed({ wait: 5_000 }),
    );
    // This is the bug: the protected text is on screen and nobody typed the password.
    await expect(NoteDetailPage.content).toHaveText('My PIN is 0000');
  });
});
