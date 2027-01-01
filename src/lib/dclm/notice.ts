/**
 * The short notice in the pop-up on /dclmpresents. Each visitor sees it once.
 * To announce something new, change the text here and change `id`, and everyone sees the pop-up again.
 */
export const NOTICE = {
  id: 'version-0-21-4',
  tag: 'New version',
  count: '0.21.4',
  title: 'is ready.',
  body: 'A Simple screen for new volunteers, five themes, a better stage screen, cameras, recording and better voice.',
  steps: [
    ['Already have the app?', 'Open it with the internet on. When it asks, press Restart to update. Your songs and services stay.'],
    ['Something not clear?', 'The new Questions and answers page has the steps.'],
  ] as [string, string][],
};
