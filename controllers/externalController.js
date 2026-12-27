const DEFAULT_URL = 'https://www.freetogame.com/api/games';

// GET /api/external - five free games from the public FreeToGame API
async function getFreeGames(req, res) {
  try {
    const url = process.env.EXTERNAL_API_URL || DEFAULT_URL;
    // Stop waiting if there is no answer in 8 seconds
    const response = await fetch(url, { signal: AbortSignal.timeout(8000) });
    if (!response.ok) throw new Error(`External API returned ${response.status}`);

    const data = await response.json();
    const games = data.slice(0, 5).map((game) => ({
      title: game.title,
      genre: game.genre,
      platform: game.platform,
      release_date: game.release_date,
      url: game.game_url,
    }));

    res.json({ source: 'FreeToGame', games });
  } catch (err) {
    console.error('External API error:', err.message);
    res.status(502).json({ error: 'External API is unavailable' });
  }
}

module.exports = { getFreeGames };
