import { MemoryIndexedKeyValueUnifiedStorage, MemoryIndexedKeyValueUnifiedStorageOptions } from "@atomiqlabs/storage-memory-indexed-kv";
import { AsyncStorageKeyValue } from "./AsyncStorageKeyValue";
export declare class RNAsyncUnifiedStorage extends MemoryIndexedKeyValueUnifiedStorage {
    storageBackend: AsyncStorageKeyValue;
    constructor(asyncStoragePrefix: string, options?: MemoryIndexedKeyValueUnifiedStorageOptions);
}
