import { useState, useEffect } from "react";
import StarshipCard from "./components/StarshipCard.jsx";
import { fetchStarshipsPage } from "./services/sw-api.js";
import "./App.css";

// Base URL is defined here for local state initialization
const BASE_URL = "https://swapi.dev/api/starships/";

const App = () => {
  // Core requirement: Hold starship objects in state (initialized to empty array)
  const [starships, setStarships] = useState([]);
  // Bonus: Track the next page URL for pagination
  const [nextPageUrl, setNextPageUrl] = useState(BASE_URL);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  /**
   * Function to fetch and load starships using the imported service function.
   */
  const loadStarships = async (url) => {
    if (url === null) return;

    setLoading(true);
    setError(null);

    // Call the service function
    const { results, next } = await fetchStarshipsPage(url);

    if (results.length > 0) {
      //  Update state by appending new results (pagination logic)
      setStarships((prevStarships) => [...prevStarships, ...results]);
    } else if (url === BASE_URL) {
      setError("No starships found. Check API connection.");
    }

    // Update the next page URL
    setNextPageUrl(next);
    setLoading(false);
  };

  // Core requirement: Use the useEffect hook to make the AJAX request once
  useEffect(() => {
    // Initial call uses the default BASE_URL
    loadStarships(BASE_URL);
  }, []);

  // Function to be called when the "Load More" button is clicked
  const handleLoadMore = () => {
    loadStarships(nextPageUrl);
  };

  return (
    <div className="app-container">
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />

      <header className="app-header">
        <h1>Star Wars Starships Index</h1>
        <p>A catalog of vessels from the galaxy far, far away.</p>
      </header>

      {/* Error Indicator */}
      {error && (
        <div
          style={{
            textAlign: "center",
            color: "red",
            fontWeight: "bold",
            padding: "10px",
          }}
        >
          Error: {error}
        </div>
      )}

      {/* Starships Grid Container */}
      <main className="starships-grid">
        {/* Core requirement: .map() over each starship object */}
        {starships.map((starship, index) => (
          <StarshipCard key={`${starship.name}-${index}`} starship={starship} />
        ))}
      </main>

      {/* Pagination / Load More Button */}
      <div style={{ textAlign: "center", padding: "30px 0" }}>
        {loading && (
          <div className="loading-indicator">
            <svg className="spinner" viewBox="0 0 24 24">
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="#f7e81d"
                strokeWidth="4"
              ></circle>
              <path
                className="opacity-75"
                fill="#f7e81d"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              ></path>
            </svg>
            Loading more starships...
          </div>
        )}

        {!loading && nextPageUrl && (
          <button
            onClick={handleLoadMore}
            disabled={loading}
            className="load-button"
          >
            Load More Starships
          </button>
        )}

        {!loading && !nextPageUrl && starships.length > 0 && (
          <p style={{ color: "#00cc00", fontWeight: "bold" }}>
            All starships loaded!
          </p>
        )}
      </div>
    </div>
  );
};

export default App;
