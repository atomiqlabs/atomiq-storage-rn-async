import { IKeyValueStorage } from "@atomiqlabs/storage-memory-indexed-kv";
/**
 * React Native AsyncStorage implementation of IKeyValueStorage.
 * Provides a key-value storage backend using React Native's AsyncStorage.
 */
export declare class AsyncStorageKeyValue implements IKeyValueStorage<true> {
    async: true;
    /** Key prefix used to namespace storage entries */
    prefix: string;
    /**
     * Creates a new AsyncStorageKeyValue instance
     * @param prefix - Prefix added to all keys to avoid collisions with other data
     */
    constructor(prefix: string);
    /** @inheritDoc */
    init(): Promise<void>;
    /** @inheritDoc */
    getKeys(): Promise<string[]>;
    /** @inheritDoc */
    get(key: string): Promise<string | null>;
    /** @inheritDoc */
    getAll(keys: string[]): Promise<(string | null)[]>;
    /** @inheritDoc */
    remove(key: string): Promise<void>;
    /** @inheritDoc */
    removeAll(keys: string[]): Promise<void>;
    /** @inheritDoc */
    set(key: string, value: string): Promise<void>;
    /** @inheritDoc */
    setAll(values: {
        key: string;
        value: string;
    }[]): Promise<void>;
}
