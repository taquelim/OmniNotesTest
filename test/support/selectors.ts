export const APP_ID = 'it.feio.android.omninotes';

/** Element of the app with this resource id, for example "note_title". */
export const byId = (id: string) => `id=${APP_ID}:id/${id}`;

/** Element of the app with this resource id and exactly this text. */
export const byIdAndText = (id: string, text: string) =>
  `android=new UiSelector().resourceId("${APP_ID}:id/${id}").text("${text}")`;
