import NoteDetailPage from '../pageobjects/NoteDetailPage.js';
import NotesListPage from '../pageobjects/NotesListPage.js';
import { openCleanApp } from '../support/app.js';

describe('Categories, checklists and reminders', () => {
  beforeEach(openCleanApp);

  it('creates a category and shows only its notes', async () => {
    await NoteDetailPage.createNote('Shopping list', 'Milk and eggs');
    await NoteDetailPage.createNote('Monthly report', 'Sales figures');

    await NotesListPage.openNote('Monthly report');
    await NoteDetailPage.addToNewCategory('Work');
    await NoteDetailPage.saveAndGoBack();

    await NotesListPage.openSection('Work');
    await expect(NotesListPage.noteTitles).toBeElementsArrayOfSize(1);
    await expect(NotesListPage.noteTitle('Monthly report')).toBeDisplayed();
  });

  it('keeps the checked items of a checklist', async () => {
    await NotesListPage.startChecklist();
    await NoteDetailPage.title.setValue('Shopping list');
    await NoteDetailPage.addChecklistItem('Milk');
    await NoteDetailPage.addChecklistItem('Bread');
    await NoteDetailPage.checkboxOf('Milk').click();
    await NoteDetailPage.saveAndGoBack();

    await NotesListPage.openNote('Shopping list');
    await expect(NoteDetailPage.checkboxOf('Milk')).toHaveAttribute('checked', 'true');
    await expect(NoteDetailPage.checkboxOf('Bread')).toHaveAttribute('checked', 'false');
  });

  it('adds a reminder to a note', async () => {
    await NoteDetailPage.createNote('Dentist', 'Bring the documents');

    await NotesListPage.openNote('Dentist');
    await NoteDetailPage.addReminder();
    await expect(NoteDetailPage.reminder).toHaveText(expect.stringContaining('Reminder set for'));
    await NoteDetailPage.saveAndGoBack();

    await NotesListPage.openSection('Reminders');
    await expect(NotesListPage.noteTitle('Dentist')).toBeDisplayed();
    await expect(NotesListPage.noteDate).toHaveText(expect.stringContaining('Reminder set for'));
  });
});
