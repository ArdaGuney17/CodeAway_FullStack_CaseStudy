const OpenAI = require('openai');

class AiService {
  constructor() {
    this.client = process.env.OPENAI_API_KEY
      ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
      : null;
  }

  /**
   * Generates country-specific override suggestions for a configuration parameter.
   * Falls back to rule-based suggestions if no OpenAI key is configured.
   */
  async generateCountrySuggestions(paramKey, description, defaultValue, type, countries) {
    if (!this.client) {
      return this._generateFallbackSuggestions(paramKey, description, defaultValue, type, countries);
    }

    try {
      const prompt = this._buildPrompt(paramKey, description, defaultValue, type, countries);

      const response = await this.client.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: 'You are a configuration management assistant. You help generate country-specific override values for mobile app configuration parameters. Always respond with valid JSON only, no markdown formatting.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.7,
        max_tokens: 500
      });

      const content = response.choices[0].message.content.trim();
      
      // Parse JSON response, handle potential markdown code blocks
      const cleanContent = content.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
      const suggestions = JSON.parse(cleanContent);
      return suggestions;

    } catch (error) {
      console.error('OpenAI API error, falling back to rule-based suggestions:', error.message);
      return this._generateFallbackSuggestions(paramKey, description, defaultValue, type, countries);
    }
  }

  /**
   * Builds the prompt for the OpenAI API call.
   */
  _buildPrompt(paramKey, description, defaultValue, type, countries) {
    return `I have a mobile app configuration parameter:
- Key: "${paramKey}"
- Description: "${description || 'No description provided'}"
- Default Value: "${defaultValue}"
- Value Type: "${type}"

Please suggest appropriate country-specific override values for the following countries: ${countries.join(', ')}.

Consider cultural differences, regional preferences, language, and local regulations when suggesting values.

Respond with a JSON object where keys are country codes and values are the suggested override values. Example format:
${JSON.stringify(Object.fromEntries(countries.map(c => [c, 'suggested_value'])), null, 2)}`;
  }

  /**
   * Generates reasonable fallback suggestions without calling OpenAI.
   * Uses simple heuristics based on the parameter key and type.
   */
  _generateFallbackSuggestions(paramKey, description, defaultValue, type, countries) {
    const suggestions = {};
    const key = paramKey.toLowerCase();

    for (const country of countries) {
      if (type === 'number') {
        const baseNum = parseFloat(defaultValue) || 0;
        // Apply small regional variations
        const variation = { 'TR': 0.85, 'US': 1.1, 'DE': 1.05, 'FR': 1.0, 'GB': 1.08, 'JP': 0.95, 'BR': 0.8 };
        const multiplier = variation[country] || 1.0;
        suggestions[country] = String(Math.round(baseNum * multiplier * 100) / 100);
      } else if (type === 'json') {
        try {
          const parsed = JSON.parse(defaultValue);
          suggestions[country] = JSON.stringify(parsed);
        } catch {
          suggestions[country] = defaultValue;
        }
      } else {
        // String type — provide localized hints
        if (key.includes('currency')) {
          const currencies = { 'TR': 'TRY', 'US': 'USD', 'DE': 'EUR', 'FR': 'EUR', 'GB': 'GBP', 'JP': 'JPY', 'BR': 'BRL' };
          suggestions[country] = currencies[country] || defaultValue;
        } else if (key.includes('language') || key.includes('locale')) {
          const locales = { 'TR': 'tr-TR', 'US': 'en-US', 'DE': 'de-DE', 'FR': 'fr-FR', 'GB': 'en-GB', 'JP': 'ja-JP', 'BR': 'pt-BR' };
          suggestions[country] = locales[country] || defaultValue;
        } else if (key.includes('url') || key.includes('endpoint')) {
          suggestions[country] = defaultValue.replace(/\.com/, `.${country.toLowerCase()}`);
        } else {
          // String type — provide localized hints or smarter variations
          if (key.includes('version')) {
            suggestions[country] = defaultValue; // Versions usually don't change by country unless specific
          } else if (key.includes('color') || key.includes('theme')) {
            const colors = { 'TR': '#E30A17', 'US': '#002868', 'DE': '#FFCE00', 'FR': '#002395', 'GB': '#00247D' };
            suggestions[country] = colors[country] || defaultValue;
          } else if (key.includes('text') || key.includes('title') || key.includes('label')) {
            const greetings = { 'TR': 'Merhaba', 'US': 'Hello', 'DE': 'Hallo', 'FR': 'Bonjour', 'GB': 'Hi' };
            suggestions[country] = `${greetings[country] || defaultValue} (localized)`;
          } else {
            suggestions[country] = `${defaultValue}`; // Just keep default if we don't have a good idea
          }
        }
      }
    }

    return suggestions;
  }
}

module.exports = new AiService();
