import type { ChainablePromiseElement } from 'webdriverio';
import { byIdAndText } from './selectors.js';

/**
 * Taps a toolbar button until the expected element shows up.
 * After most actions the app shows a short message on top of the toolbar. It takes the taps meant
 * for the buttons below it, and it is not in the element tree, so we cannot wait for it to go away.
 */
export async function tapToolbarButton(
  button: ChainablePromiseElement,
  expected: ChainablePromiseElement,
): Promise<void> {
  await browser.waitUntil(
    async () => {
      if (await expected.isDisplayed()) return true;
      if (await button.isDisplayed()) await button.click();
      return expected.waitForDisplayed({ timeout: 2_000 }).catch(() => false);
    },
    { timeout: 15_000, timeoutMsg: 'The toolbar button did not open the expected screen' },
  );
}

/** Chooses an option from the "More options" menu of the current screen. */
export async function chooseFromMenu(option: string): Promise<void> {
  const menuOption = $(byIdAndText('title', option));
  await tapToolbarButton($('~More options'), menuOption);
  await menuOption.click();
}

/** The keyboard can cover the buttons at the bottom of a dialog. */
export async function hideKeyboard(): Promise<void> {
  if (await driver.isKeyboardShown()) await driver.hideKeyboard();
}
