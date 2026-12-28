import NoteDetailPage from '../pageobjects/NoteDetailPage.js';
import NotesListPage from '../pageobjects/NotesListPage.js';
import { openCleanApp, restartApp } from '../support/app.js';

describe('Notes', () => {
  beforeEach(openCleanApp);

  it('creates a note and keeps it after the app restarts', async () => {
    await NoteDetailPage.createNote('Shopping list', 'Milk and eggs');
    await expect(NotesListPage.noteTitle('Shopping list')).toBeDisplayed();

    await restartApp();

    await expect(NotesListPage.noteTitles).toBeElementsArrayOfSize(1);
    await NotesListPage.openNote('Shopping list');
    await expect(NoteDetailPage.title).toHaveText('Shopping list');
    await expect(NoteDetailPage.content).toHaveText('Milk and eggs');
  });

  it('saves the changes made to an existing note', async () => {
    await NoteDetailPage.createNote('Shopping list', 'Milk and eggs');

    await NotesListPage.openNote('Shopping list');
    await NoteDetailPage.write('Weekend shopping', 'Bread and cheese');
    await NoteDetailPage.saveAndGoBack();

    // One note only: the original was changed, not copied.
    await expect(NotesListPage.noteTitle('Weekend shopping')).toBeDisplayed();
    await expect(NotesListPage.noteTitles).toBeElementsArrayOfSize(1);
    await NotesListPage.openNote('Weekend shopping');
    await expect(NoteDetailPage.content).toHaveText('Bread and cheese');
  });

  it('does not save an empty note', async () => {
    await NotesListPage.startTextNote();
    await expect(NoteDetailPage.title).toBeDisplayed();
    await NoteDetailPage.saveAndGoBack();

    await expect(NotesListPage.emptyMessage).toBeDisplayed();
    await expect(NotesListPage.noteTitles).toBeElementsArrayOfSize(0);
  });
});
