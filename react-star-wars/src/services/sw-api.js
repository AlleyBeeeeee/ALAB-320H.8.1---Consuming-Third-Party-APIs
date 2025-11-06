const BASE_URL = "https://swapi.dev/api/starships/";

/**
 * Fetches a single page of starship data from the specified URL.
 * It is exported as a named function, as required by the lab instructions.
 * * @param {string | null} url The URL to fetch (defaults to the first page if null).
 * @returns {Promise<{results: Array, next: string | null}>} An object containing the starships and the next page URL.
 */
export async function fetchStarshipsPage(url = BASE_URL) {
  if (!url) {
    return { results: [], next: null };
  }

  try {
    // The hint suggests adding a trailing slash if CORS is an issue, which we handle via BASE_URL.
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();

    // Returns the array of starship objects and the next pagination URL
    return {
      results: data.results || [],
      next: data.next || null,
    };
  } catch (error) {
    console.error("Error fetching starships:", error);
    return { results: [], next: null };
  }
}
