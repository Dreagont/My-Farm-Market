// A staged release HTML entry opts in explicitly. Query strings never select a database.
export const releaseEntry = document.documentElement.dataset.profile === 'release';
export const preferencePrefix = releaseEntry ? 'mfm.release.' : 'mfm.preview.';
export const hintKey = releaseEntry ? 'mfm.release.hints' : 'mfm.hints';
