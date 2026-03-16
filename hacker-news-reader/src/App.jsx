import { useEffect, useState } from "react";

export default function App() {
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sort, setSort] = useState("time");

  useEffect(() => {
    async function loadStories() {
      const ids = await fetch(
        "https://hacker-news.firebaseio.com/v0/topstories.json"
      ).then((r) => r.json());

      const first25 = ids.slice(0, 25);

      const storyData = await Promise.all(
        first25.map((id) =>
          fetch(`https://hacker-news.firebaseio.com/v0/item/${id}.json`).then(
            (r) => r.json()
          )
        )
      );

      setStories(storyData);
      setLoading(false);
    }

    loadStories();
  }, []);

  const sortedStories = [...stories].sort((a, b) => {
    if (sort === "time") return b.time - a.time;
    if (sort === "score") return b.score - a.score;
    if (sort === "author") return a.by.localeCompare(b.by);
    return 0;
  });

  return (
    <div className="container">
      <h1>Hacker News Reader</h1>

      <select onChange={(e) => setSort(e.target.value)}>
        <option value="time">Sort by Time</option>
        <option value="score">Sort by Score</option>
        <option value="author">Sort by Author</option>
      </select>

      {loading && <p>Loading stories...</p>}

      <ul>
        {sortedStories.map((story) => (
          <li key={story.id}>
            <a
              href={
                story.url ||
                `https://news.ycombinator.com/item?id=${story.id}`
              }
              target="_blank"
              rel="noopener noreferrer"
            >
              {story.title}
            </a>
            <span className="meta">
              {story.by} | score: {story.score}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}