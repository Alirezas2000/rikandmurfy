import { useState, useEffect } from "react";
import Header from "./components/Header/Header";
import CharacterList from "./components/CharacterList/CharacterList";
import CharacterDetail from "./components/CharacterDetail/CharacterDetail";
import { getCharacters, getCharacterById, getEpisodes } from "./api/rickAndMorty";

export default function App() {
  const [characters, setCharacters] = useState([]);
  const [selectedChar, setSelectedChar] = useState(null);
  const [search, setSearch] = useState("");
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [detailLoading, setDetailLoading] = useState(false);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  // Load characters
  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        setError(null);
        const res = await getCharacters(page, search);
        const newChars = res.data.results;
        setCharacters(prev => page === 1 ? newChars : [...prev, ...newChars]);
        setHasMore(!!res.data.info.next);
      } catch (err) {
        setError("Failed to load characters");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [page, search]);

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => setPage(1), 500);
    return () => clearTimeout(timer);
  }, [search]);

  // Select character
  const handleSelect = async (char) => {
    try {
      setDetailLoading(true);
      const res = await getCharacterById(char.id);
      const full = res.data;
      const eps = await getEpisodes(full.episode.slice(0, 5));
      setSelectedChar({ ...full, episodeData: eps });
    } catch (err) {
      setError("Failed to load details");
    } finally {
      setDetailLoading(false);
    }
  };

  // Toggle favorite
  const toggleFavorite = (char) => {
    setFavorites(prev => {
      const exists = prev.find(f => f.id === char.id);
      return exists ? prev.filter(f => f.id !== char.id) : [...prev, char];
    });
  };

  const loadMore = () => hasMore && !loading && setPage(p => p + 1);

  return (
    <>
      <Header search={search} setSearch={setSearch} favoriteCount={favorites.length} />
      <main className="main">
        <CharacterList
          characters={characters}
          onSelect={handleSelect}
          onToggleFavorite={toggleFavorite}
          favorites={favorites}
          loading={loading}
          error={error}
          hasMore={hasMore}
          onLoadMore={loadMore}
        />
        <CharacterDetail
          character={selectedChar}
          onToggleFavorite={toggleFavorite}
          isFavorite={favorites.some(f => f.id === selectedChar?.id)}
          loading={detailLoading}
        />
      </main>
    </>
  );
}