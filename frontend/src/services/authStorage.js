export const getAuthToken = () => {
  const stored = localStorage.getItem('expiry-tracker-auth');
  if (!stored) return null;
  try {
    const parsed = JSON.parse(stored);
    return parsed.token;
  } catch {
    return null;
  }
};

