"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RNAsyncUnifiedStorage = void 0;
const storage_memory_indexed_kv_1 = require("@atomiqlabs/storage-memory-indexed-kv");
const AsyncStorageKeyValue_1 = require("./AsyncStorageKeyValue");
/**
 * React Native unified storage implementation using AsyncStorage as the backend.
 * Extends MemoryIndexedKeyValueUnifiedStorage to provide indexed queries on top of AsyncStorage.
 */
class RNAsyncUnifiedStorage extends storage_memory_indexed_kv_1.MemoryIndexedKeyValueUnifiedStorage {
    /**
     * Creates a new RNAsyncUnifiedStorage instance
     * @param asyncStoragePrefix - Prefix added to all keys to avoid collisions with other data
     * @param options - Configuration options for batch processing and index behavior
     */
    constructor(asyncStoragePrefix, options) {
        const storageBackend = new AsyncStorageKeyValue_1.AsyncStorageKeyValue(asyncStoragePrefix);
        super(storageBackend, options);
        this.storageBackend = storageBackend;
    }
}
exports.RNAsyncUnifiedStorage = RNAsyncUnifiedStorage;
