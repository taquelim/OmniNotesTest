import ChangelogDialog from '../pageobjects/ChangelogDialog.js';
import IntroPage from '../pageobjects/IntroPage.js';
import NotesListPage from '../pageobjects/NotesListPage.js';
import { APP_ID } from './selectors.js';

/**
 * Opens the app as if it had just been installed: no notes and no password.
 * The app remembers the last section it showed, so every test starts from here.
 *
 * A busy emulator can freeze while the app opens, so this step gets a second attempt.
 * Only this step: the tests themselves are never retried, because that would hide real failures.
 */
export async function openCleanApp(): Promise<void> {
  try {
    await resetAndOpenApp();
  } catch (error) {
    console.warn(`The app did not open, trying once more. ${error}`);
    await resetAndOpenApp();
  }
}

async function resetAndOpenApp(): Promise<void> {
  await driver.execute('mobile: clearApp', { appId: APP_ID });
  // Clearing the data also removes this permission, and the system dialog would cover the app.
  await driver.execute('mobile: changePermissions', {
    appPackage: APP_ID,
    permissions: 'android.permission.POST_NOTIFICATIONS',
    action: 'grant',
  });
  await driver.execute('mobile: activateApp', { appId: APP_ID });
  await IntroPage.skip();
  await NotesListPage.waitUntilOpen();
}

/**
 * Closes and reopens the app, keeping its data.
 * Use it once per test: the changelog it closes only appears on the first restart.
 */
export async function restartApp(): Promise<void> {
  await driver.execute('mobile: terminateApp', { appId: APP_ID });
  await driver.execute('mobile: activateApp', { appId: APP_ID });
  await ChangelogDialog.close();
  await NotesListPage.waitUntilOpen();
}
