const NAME = 'payapi-test-key';

/** The last key made in this tab, so that the docs can use it. It is gone when the tab is. */
export const readKey = () => {
  try {
    return sessionStorage.getItem(NAME) ?? '';
  } catch {
    return '';
  }
};
export const keepKey = (key: string) => {
  try {
    sessionStorage.setItem(NAME, key);
  } catch {
    // Storage blocked: it can still be copied.
  }
};
