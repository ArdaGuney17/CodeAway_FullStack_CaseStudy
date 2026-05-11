const configService = require('../../../services/configService');

class ConfigController {
  async getAll(req, res) {
    try {
      const configs = await configService.getAllConfigs();
      res.json(configs);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async update(req, res) {
    try {
      const { id } = req.params;
      const updatedConfig = await configService.updateConfig(id, req.body);
      res.json(updatedConfig);
    } catch (error) {
      if (error.message.includes('Conflict')) {
        res.status(409).json({ error: error.message });
      } else {
        res.status(500).json({ error: error.message });
      }
    }
  }

  async create(req, res) {
    try {
      const newConfig = await configService.createConfig(req.body);
      res.status(201).json(newConfig);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  // The endpoint for mobile apps
  async getAppConfig(req, res) {
    try {
      const country = req.query.country;
      const configs = await configService.getAllConfigs();
      
      const response = {};
      configs.forEach(config => {
        let value = config.defaultValue;
        
        if (country && config.countryOverrides && config.countryOverrides[country]) {
          value = config.countryOverrides[country];
        }
        
        // Handle type conversion if necessary (stored as strings in sample)
        if (config.type === 'number') {
          response[config.key] = parseFloat(value);
        } else if (config.type === 'json') {
          try {
            response[config.key] = JSON.parse(value);
          } catch (e) {
            response[config.key] = value;
          }
        } else {
          response[config.key] = value;
        }
      });
      
      res.json(response);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

module.exports = new ConfigController();
