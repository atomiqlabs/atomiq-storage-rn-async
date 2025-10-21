"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RNAsyncUnifiedStorage = void 0;
const storage_memory_indexed_kv_1 = require("@atomiqlabs/storage-memory-indexed-kv");
const AsyncStorageKeyValue_1 = require("./AsyncStorageKeyValue");
class RNAsyncUnifiedStorage extends storage_memory_indexed_kv_1.MemoryIndexedKeyValueUnifiedStorage {
    constructor(asyncStoragePrefix, options) {
        const storageBackend = new AsyncStorageKeyValue_1.AsyncStorageKeyValue(asyncStoragePrefix);
        super(storageBackend, options);
        this.storageBackend = storageBackend;
    }
}
exports.RNAsyncUnifiedStorage = RNAsyncUnifiedStorage;
