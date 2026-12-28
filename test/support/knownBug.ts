import allure from '@wdio/allure-reporter';

/**
 * Checks behaviour that is broken in the app today, without turning the suite red.
 * The check describes the CORRECT behaviour. While the bug exists the check fails and the test
 * passes. Once the bug is fixed the test fails, to remind us to turn it into a normal test.
 */
export async function expectKnownBug(description: string, correctBehaviour: () => Promise<unknown>): Promise<void> {
  allure.addTag('known bug');
  allure.addDescription(`Known bug: ${description}`, 'text');

  let isFixed = true;
  try {
    await correctBehaviour();
  } catch {
    isFixed = false;
  }
  if (isFixed) throw new Error(`This bug seems to be fixed, remove expectKnownBug: ${description}`);
}
