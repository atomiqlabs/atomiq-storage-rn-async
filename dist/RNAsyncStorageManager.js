"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RNAsyncStorageManager = void 0;
const async_storage_1 = require("@react-native-async-storage/async-storage");
/**
 * React Native AsyncStorage implementation of IStorageManager.
 * Persists StorageObject instances using React Native's AsyncStorage.
 *
 * @typeParam T - Type of StorageObject to manage
 */
class RNAsyncStorageManager {
    /**
     * Creates a new RNAsyncStorageManager instance
     * @param asyncStoragePrefix - Prefix added to all keys to avoid collisions with other data
     */
    constructor(asyncStoragePrefix) {
        /** @inheritDoc */
        this.data = {};
        this.prefix = asyncStoragePrefix;
    }
    /** @inheritDoc */
    init() {
        return Promise.resolve();
    }
    /** @inheritDoc */
    async loadData(type) {
        const allKeys = await async_storage_1.default.getAllKeys();
        const keys = allKeys
            .filter(key => key.startsWith(this.prefix));
        const values = await async_storage_1.default.multiGet(keys);
        const prefixLength = this.prefix.length;
        this.data = {};
        const allData = [];
        values.forEach(([key, valueStr]) => {
            if (valueStr == null)
                return;
            const value = JSON.parse(valueStr);
            const obj = new type(value);
            this.data[key.substring(prefixLength)] = obj;
            allData.push(obj);
        });
        return allData;
    }
    /** @inheritDoc */
    async removeData(hash) {
        delete this.data[hash];
        return async_storage_1.default.removeItem(this.prefix + hash);
    }
    /** @inheritDoc */
    async removeDataArr(keys) {
        keys.forEach(key => delete this.data[key]);
        return async_storage_1.default.multiRemove(keys.map(key => this.prefix + key));
    }
    /** @inheritDoc */
    async saveData(hash, object) {
        this.data[hash] = object;
        return async_storage_1.default.setItem(this.prefix + hash, JSON.stringify(object.serialize()));
    }
    /** @inheritDoc */
    async saveDataArr(values) {
        values.forEach(val => this.data[val.id] = val.object);
        return async_storage_1.default.multiSet(values.map(val => [this.prefix + val.id, JSON.stringify(val.object.serialize())]));
    }
}
exports.RNAsyncStorageManager = RNAsyncStorageManager;
