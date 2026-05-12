const aiService = require('../../services/aiService');

class AiController {
  async suggest(req, res) {
    try {
      const { key, description, defaultValue, type, countries } = req.body;

      // Validate required fields
      if (!key || !defaultValue || !countries || !Array.isArray(countries) || countries.length === 0) {
        return res.status(400).json({ 
          error: 'Missing required fields: key, defaultValue, and countries (array) are required.' 
        });
      }

      // Validate country codes (2-letter uppercase)
      const validCountries = countries
        .map(c => String(c).toUpperCase().trim())
        .filter(c => /^[A-Z]{2}$/.test(c));

      if (validCountries.length === 0) {
        return res.status(400).json({ error: 'No valid country codes provided. Use 2-letter ISO codes (e.g., TR, US, DE).' });
      }

      const suggestions = await aiService.generateCountrySuggestions(
        key,
        description || '',
        defaultValue,
        type || 'string',
        validCountries
      );

      res.json({ suggestions });
    } catch (error) {
      console.error('AI suggestion error:', error);
      res.status(500).json({ error: 'Failed to generate AI suggestions. ' + error.message });
    }
  }
}

module.exports = new AiController();
