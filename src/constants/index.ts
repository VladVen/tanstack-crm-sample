export const PAGE_SIZE = 20;
export const MAX_PAGE_SIZE = 1000;
export const DEFAULT_PAGE_INDEX = 1;

export const PASSWORD_TEMPLATE =
  '^(?=.*\\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[~`!@#$%^&*()_\\-+={[}\\]|\\\\:;"\'<,>.?/])[A-Za-z\\d~`!@#$%^&*()_\\-+={[}\\]|\\\\:;"\'<,>.?/]+$';

export const NAME_TEMPLATE = /^[\p{L}'][\p{L}\p{M}'\-.,\s]*$/u;
export const LOGIN_TEMPLATE = /^[a-z0-9_\-.]{6,64}$/;
