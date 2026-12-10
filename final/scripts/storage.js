const KEY = "chicken-breed-hub-favorites";

export function getFavorites() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || [];
  } catch {
    return [];
  }
}

export function toggleFavorite(id) {
  const favorites = getFavorites();
  const isSaved = favorites.includes(id);
  const updated = isSaved
    ? favorites.filter((savedId) => savedId !== id)
    : [...favorites, id];

  try {
    localStorage.setItem(KEY, JSON.stringify(updated));
  } catch {
    return isSaved;
  }

  return !isSaved;
}