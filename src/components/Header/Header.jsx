import Input from "../UI/Input";
import Badge from "../UI/Badge";

export default function Header({ search, setSearch, favoriteCount }) {
  return (
    <header className="header">
      <div className="header-logo">Rick & Morty</div>
      <Input
        placeholder="Search character..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <div className="header-counter">{favoriteCount} Favorites</div>
      <button className="header-favourites">
        <svg className="header-favourites_icon" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
        </svg>
        <Badge count={favoriteCount} />
      </button>
    </header>
  );
}