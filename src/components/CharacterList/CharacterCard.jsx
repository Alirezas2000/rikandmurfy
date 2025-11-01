export default function CharacterCard({ character, onSelect, onToggleFavorite, isFavorite }) {
  return (
    <div className="character" onClick={() => onSelect(character)}>
      <img src={character.image} alt={character.name} className="character-image" />
      <div className="character-content">
        <h3 className="character-name">{character.name}</h3>
        <div className="character-status">
          <span className={`character-status_icon ${character.status.toLowerCase()}`}></span>
          {character.status} - {character.species}
        </div>
      </div>
      <button
        className="character-info"
        onClick={(e) => {
          e.stopPropagation();
          onToggleFavorite(character);
        }}
      >
        <svg
          className="character-info_icon"
          viewBox="0 0 24 24"
          fill={isFavorite ? "var(--rose-500)" : "none"}
          stroke="currentColor"
        >
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
        </svg>
      </button>
    </div>
  );
}