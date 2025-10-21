"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RNAsyncStorageManager = void 0;
const async_storage_1 = require("@react-native-async-storage/async-storage");
class RNAsyncStorageManager {
    constructor(asyncStoragePrefix) {
        this.data = {};
        this.prefix = asyncStoragePrefix;
    }
    init() {
        return Promise.resolve();
    }
    async loadData(type) {
        const allKeys = await async_storage_1.default.getAllKeys();
        const keys = allKeys
            .filter(key => key.startsWith(this.prefix));
        const values = await async_storage_1.default.multiGet(keys);
        const prefixLength = this.prefix.length;
        this.data = {};
        const allData = [];
        values.forEach(([key, valueStr]) => {
            const value = JSON.parse(valueStr);
            const obj = new type(value);
            this.data[key.substring(prefixLength)] = obj;
            allData.push(obj);
        });
        return allData;
    }
    async removeData(hash) {
        delete this.data[hash];
        return async_storage_1.default.removeItem(this.prefix + hash);
    }
    async removeDataArr(keys) {
        keys.forEach(key => delete this.data[key]);
        return async_storage_1.default.multiRemove(keys.map(key => this.prefix + key));
    }
    async saveData(hash, object) {
        this.data[hash] = object;
        return async_storage_1.default.setItem(this.prefix + hash, JSON.stringify(object.serialize()));
    }
    async saveDataArr(values) {
        values.forEach(val => this.data[val.id] = val.object);
        return async_storage_1.default.multiSet(values.map(val => [this.prefix + val.id, JSON.stringify(val.object.serialize())]));
    }
}
exports.RNAsyncStorageManager = RNAsyncStorageManager;
