function HeartIcon({ id, onToggleFavorite, favoriteList }) {
  const isFavorite = favoriteList.includes(id);
  console.log(typeof id);
  return isFavorite ? (
    <i className="fa-solid fa-heart" onClick={() => onToggleFavorite(id)}></i>
  ) : (
    <i className="fa-regular fa-heart" onClick={() => onToggleFavorite(id)}></i>
  );
}

export { HeartIcon };
