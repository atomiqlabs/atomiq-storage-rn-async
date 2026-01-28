"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AsyncStorageKeyValue = void 0;
const async_storage_1 = require("@react-native-async-storage/async-storage");
/**
 * React Native AsyncStorage implementation of IKeyValueStorage.
 * Provides a key-value storage backend using React Native's AsyncStorage.
 */
class AsyncStorageKeyValue {
    /**
     * Creates a new AsyncStorageKeyValue instance
     * @param prefix - Prefix added to all keys to avoid collisions with other data
     */
    constructor(prefix) {
        this.async = true;
        this.prefix = prefix;
    }
    /** @inheritDoc */
    init() {
        return Promise.resolve();
    }
    /** @inheritDoc */
    async getKeys() {
        const keys = await async_storage_1.default.getAllKeys();
        const prefixLength = this.prefix.length;
        return keys
            .filter(key => key.startsWith(this.prefix))
            .map(key => key.substring(prefixLength));
    }
    /** @inheritDoc */
    get(key) {
        return async_storage_1.default.getItem(this.prefix + key);
    }
    /** @inheritDoc */
    async getAll(keys) {
        const storageKeys = keys.map(key => this.prefix + key);
        const result = new Map(await async_storage_1.default.multiGet(storageKeys));
        return storageKeys.map(key => result.get(key) ?? null);
    }
    /** @inheritDoc */
    remove(key) {
        return async_storage_1.default.removeItem(this.prefix + key);
    }
    /** @inheritDoc */
    removeAll(keys) {
        return async_storage_1.default.multiRemove(keys.map(key => this.prefix + key));
    }
    /** @inheritDoc */
    set(key, value) {
        return async_storage_1.default.setItem(this.prefix + key, value);
    }
    /** @inheritDoc */
    setAll(values) {
        return async_storage_1.default.multiSet(values.map(val => [this.prefix + val.key, val.value]));
    }
}
exports.AsyncStorageKeyValue = AsyncStorageKeyValue;
