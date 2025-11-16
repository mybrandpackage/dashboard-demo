const ACCESS_KEY = 'mbp_tokens';

type Tokens = { accessToken: string; refreshToken: string };

export const getStoredTokens = (): Tokens | null => {
  if (typeof localStorage === 'undefined') return null;
  const raw = localStorage.getItem(ACCESS_KEY);
  return raw ? (JSON.parse(raw) as Tokens) : null;
};

export const setStoredTokens = (tokens: Tokens) => {
  if (typeof localStorage === 'undefined') return;
  localStorage.setItem(ACCESS_KEY, JSON.stringify(tokens));
};

export const clearStoredTokens = () => {
  if (typeof localStorage === 'undefined') return;
  localStorage.removeItem(ACCESS_KEY);
};
