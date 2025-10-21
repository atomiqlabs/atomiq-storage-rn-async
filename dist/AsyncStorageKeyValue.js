"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AsyncStorageKeyValue = void 0;
const async_storage_1 = require("@react-native-async-storage/async-storage");
class AsyncStorageKeyValue {
    constructor(prefix) {
        this.prefix = prefix;
    }
    init() {
        return Promise.resolve();
    }
    async getKeys() {
        const keys = await async_storage_1.default.getAllKeys();
        const prefixLength = this.prefix.length;
        return keys
            .filter(key => key.startsWith(this.prefix))
            .map(key => key.substring(prefixLength));
    }
    get(key) {
        return async_storage_1.default.getItem(this.prefix + key);
    }
    async getAll(keys) {
        const storageKeys = keys.map(key => this.prefix + key);
        const result = new Map(await async_storage_1.default.multiGet(storageKeys));
        return storageKeys.map(key => result.get(key));
    }
    remove(key) {
        return async_storage_1.default.removeItem(this.prefix + key);
    }
    removeAll(keys) {
        return async_storage_1.default.multiRemove(keys.map(key => this.prefix + key));
    }
    set(key, value) {
        return async_storage_1.default.setItem(this.prefix + key, value);
    }
    setAll(values) {
        return async_storage_1.default.multiSet(values.map(val => [this.prefix + val.key, val.value]));
    }
}
exports.AsyncStorageKeyValue = AsyncStorageKeyValue;
