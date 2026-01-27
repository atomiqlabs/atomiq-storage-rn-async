import {
    MemoryIndexedKeyValueUnifiedStorage,
    MemoryIndexedKeyValueUnifiedStorageOptions
} from "@atomiqlabs/storage-memory-indexed-kv";
import {AsyncStorageKeyValue} from "./AsyncStorageKeyValue";


/**
 * React Native unified storage implementation using AsyncStorage as the backend.
 * Extends MemoryIndexedKeyValueUnifiedStorage to provide indexed queries on top of AsyncStorage.
 */
export class RNAsyncUnifiedStorage extends MemoryIndexedKeyValueUnifiedStorage {

    storageBackend: AsyncStorageKeyValue;

    /**
     * Creates a new RNAsyncUnifiedStorage instance
     * @param asyncStoragePrefix - Prefix added to all keys to avoid collisions with other data
     * @param options - Configuration options for batch processing and index behavior
     */
    constructor(asyncStoragePrefix: string, options?: MemoryIndexedKeyValueUnifiedStorageOptions) {
        const storageBackend = new AsyncStorageKeyValue(asyncStoragePrefix);
        super(storageBackend, options);
        this.storageBackend = storageBackend;
    }

}
