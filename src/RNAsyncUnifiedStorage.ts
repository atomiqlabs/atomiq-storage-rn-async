import {
    MemoryIndexedKeyValueUnifiedStorage,
    MemoryIndexedKeyValueUnifiedStorageOptions
} from "@atomiqlabs/storage-memory-indexed-kv";
import {AsyncStorageKeyValue} from "./AsyncStorageKeyValue";


export class RNAsyncUnifiedStorage extends MemoryIndexedKeyValueUnifiedStorage {

    storageBackend: AsyncStorageKeyValue;

    constructor(asyncStoragePrefix: string, options?: MemoryIndexedKeyValueUnifiedStorageOptions) {
        const storageBackend = new AsyncStorageKeyValue(asyncStoragePrefix);
        super(storageBackend, options);
        this.storageBackend = storageBackend;
    }

}
