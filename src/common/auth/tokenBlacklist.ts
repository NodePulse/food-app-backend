const blacklist = new Set<string>();

export const addToBlacklist = (token: string) => {
  blacklist.add(token);
};

export const isBlacklisted = (token?: string | null) => {
  if (!token) return false;
  return blacklist.has(token);
};

export default { addToBlacklist, isBlacklisted };
