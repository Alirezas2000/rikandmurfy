export default function EpisodeList({ episodes }) {
  return (
    <div className="character-episodes_list">
      <div className="character-episodes_header">
        <h2 className="character-episodes_title">Episodes</h2>
        <button className="character-episode_sort">
          <svg className="character-episode_sort-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M7 10l5 5 5-5z"/>
          </svg>
        </button>
      </div>
      <div>
        {episodes.map(ep => (
          <div key={ep.id} className="character-episode_item">
            <div className="character-episode_item-info">
              <span className="character-episode_number">{ep.episode}</span>
              <span className="character-episode_title">{ep.name}</span>
            </div>
            <span className="character-episode_date">
              {new Date(ep.air_date).toLocaleDateString()}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}