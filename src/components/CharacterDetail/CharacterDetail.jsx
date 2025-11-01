import Button from "../UI/Button";
import EpisodeList from "./EpisodeList";

export default function CharacterDetail({ character, onToggleFavorite, isFavorite, loading }) {
  if (!character && !loading) return null;
  if (loading) return <div className="loading">Loading details...</div>;

  return (
    <div className="character-detail">
      <div className="character-detail_info">
        <img src={character.image} alt={character.name} className="character-detail_image" />
        <div className="character-detail_content">
          <h2 className="character-detail_name">{character.name}</h2>
          <div className="character-detail_status">
            <span className={`character-detail_status-icon ${character.status.toLowerCase()}`}></span>
            {character.status} - {character.species}
          </div>
          <div className="character-detail_location">
            Last known location:
            <div className="character-detail_location-name">{character.location.name}</div>
          </div>
          <Button onClick={() => onToggleFavorite(character)}>
            {isFavorite ? "Remove from Favorites" : "Add to Favorites"}
          </Button>
        </div>
      </div>
      <EpisodeList episodes={character.episodeData || []} />
    </div>
  );
}