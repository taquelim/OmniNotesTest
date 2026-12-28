import NoteDetailPage from '../pageobjects/NoteDetailPage.js';
import NotesListPage from '../pageobjects/NotesListPage.js';
import { openCleanApp } from '../support/app.js';

describe('Archive and trash', () => {
  beforeEach(async () => {
    await openCleanApp();
    await NoteDetailPage.createNote('Shopping list', 'Milk and eggs');
    await NotesListPage.openNote('Shopping list');
  });

  it('moves a note to the archive', async () => {
    await NoteDetailPage.archive();
    await expect(NotesListPage.emptyMessage).toBeDisplayed();

    await NotesListPage.openSection('Archive');
    await expect(NotesListPage.noteTitle('Shopping list')).toBeDisplayed();
  });

  it('restores a note from the trash', async () => {
    await NoteDetailPage.moveToTrash();
    await expect(NotesListPage.emptyMessage).toBeDisplayed();

    await NotesListPage.openSection('Trash');
    await NotesListPage.openNote('Shopping list');
    await NoteDetailPage.restoreFromTrash();
    await expect(NotesListPage.emptyMessage).toBeDisplayed();

    await NotesListPage.openSection('Notes');
    await NotesListPage.openNote('Shopping list');
    await expect(NoteDetailPage.content).toHaveText('Milk and eggs');
  });

  it('deletes a trashed note forever', async () => {
    await NoteDetailPage.moveToTrash();
    await NotesListPage.openSection('Trash');
    await NotesListPage.openNote('Shopping list');
    await NoteDetailPage.deleteForever();
    await expect(NotesListPage.emptyMessage).toBeDisplayed();

    await NotesListPage.openSection('Notes');
    await expect(NotesListPage.emptyMessage).toBeDisplayed();
  });
});
