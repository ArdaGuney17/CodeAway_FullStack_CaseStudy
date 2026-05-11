const { db } = require('../config/firebase');

class ConfigService {
  async getAllConfigs() {
    const snapshot = await db.collection('configs').get();
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  }

  async getConfigByKey(key) {
    const snapshot = await db.collection('configs').where('key', '==', key).limit(1).get();
    if (snapshot.empty) return null;
    return { id: snapshot.docs[0].id, ...snapshot.docs[0].data() };
  }

  async updateConfig(id, data) {
    const docRef = db.collection('configs').doc(id);
    
    return await db.runTransaction(async (transaction) => {
      const doc = await transaction.get(docRef);
      if (!doc.exists) {
        throw new Error('Config not found');
      }

      const currentData = doc.data();
      
      // Optimistic Concurrency Control: Check version
      if (data.version !== currentData.version) {
        throw new Error('Conflict: The configuration has been updated by another user. Please refresh.');
      }

      const newData = {
        ...data,
        version: currentData.version + 1,
        lastUpdated: new Date().toISOString()
      };

      transaction.update(docRef, newData);
      return { id, ...newData };
    });
  }

  async createConfig(data) {
    const configData = {
      ...data,
      version: 1,
      lastUpdated: new Date().toISOString(),
      countryOverrides: data.countryOverrides || {}
    };
    const docRef = await db.collection('configs').add(configData);
    return { id: docRef.id, ...configData };
  }
}

module.exports = new ConfigService();
