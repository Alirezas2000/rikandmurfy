 import { getCharacters } from "../api/rickAndMorty";
import CharacterCard from "./CharacterCard";

export default function CharacterList({
  characters,
  onSelect,
  onToggleFavorite,
  favorites,
  loading,
  error,
  hasMore,
  onLoadMore,
}) {
  if (loading && characters.length === 0) return <div className="loading">Loading...</div>;
  if (error) return <div className="error">{error}</div>;

  const favoriteIds = favorites.map(f => f.id);

  return (
    <div className="characters-list">
      {characters.map(char => (
        <CharacterCard
          key={char.id}
          character={char}
          onSelect={onSelect}
          onToggleFavorite={onToggleFavorite}
          isFavorite={favoriteIds.includes(char.id)}
        />
      ))}
      {hasMore && (
        <button className="load-more-btn" onClick={onLoadMore} disabled={loading}>
          {loading ? "Loading..." : "Load More"}
        </button>
      )}
    </div>
  );
}