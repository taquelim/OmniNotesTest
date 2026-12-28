import NoteDetailPage from '../pageobjects/NoteDetailPage.js';
import NotesListPage from '../pageobjects/NotesListPage.js';
import { openCleanApp } from '../support/app.js';

describe('Search', () => {
  beforeEach(async () => {
    await openCleanApp();
    await NoteDetailPage.createNote('Shopping list', 'Milk and eggs');
    await NoteDetailPage.createNote('Holidays', 'Book the flight');
  });

  it('shows only the notes that contain the text', async () => {
    await NotesListPage.search('flight');

    await expect(NotesListPage.noteTitles).toBeElementsArrayOfSize(1);
    await expect(NotesListPage.noteTitle('Holidays')).toBeDisplayed();
  });

  it('shows an empty list when no note contains the text', async () => {
    await NotesListPage.search('dentist');

    await expect(NotesListPage.emptyMessage).toBeDisplayed();
    await expect(NotesListPage.noteTitles).toBeElementsArrayOfSize(0);
  });
});
