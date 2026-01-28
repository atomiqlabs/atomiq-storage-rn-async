import {IKeyValueStorage} from "@atomiqlabs/storage-memory-indexed-kv";
import AsyncStorage from "@react-native-async-storage/async-storage";

/**
 * React Native AsyncStorage implementation of IKeyValueStorage.
 * Provides a key-value storage backend using React Native's AsyncStorage.
 */
export class AsyncStorageKeyValue implements IKeyValueStorage<true> {
    async: true = true;

    /** Key prefix used to namespace storage entries */
    prefix: string;

    /**
     * Creates a new AsyncStorageKeyValue instance
     * @param prefix - Prefix added to all keys to avoid collisions with other data
     */
    constructor(prefix: string) {
        this.prefix = prefix;
    }

    /** @inheritDoc */
    init(): Promise<void> {
        return Promise.resolve();
    }

    /** @inheritDoc */
    async getKeys(): Promise<string[]> {
        const keys = await AsyncStorage.getAllKeys();
        const prefixLength = this.prefix.length;
        return keys
            .filter(key => key.startsWith(this.prefix))
            .map(key => key.substring(prefixLength));
    }

    /** @inheritDoc */
    get(key: string): Promise<string | null> {
        return AsyncStorage.getItem(this.prefix+key);
    }

    /** @inheritDoc */
    async getAll(keys: string[]): Promise<(string | null)[]> {
        const storageKeys = keys.map(key => this.prefix+key);
        const result = new Map(await AsyncStorage.multiGet(storageKeys));
        return storageKeys.map(key => result.get(key) ?? null);
    }

    /** @inheritDoc */
    remove(key: string): Promise<void> {
        return AsyncStorage.removeItem(this.prefix+key);
    }

    /** @inheritDoc */
    removeAll(keys: string[]): Promise<void> {
        return AsyncStorage.multiRemove(keys.map(key => this.prefix+key));
    }

    /** @inheritDoc */
    set(key: string, value: string): Promise<void> {
        return AsyncStorage.setItem(this.prefix+key, value);
    }

    /** @inheritDoc */
    setAll(values: { key: string; value: string }[]): Promise<void> {
        return AsyncStorage.multiSet(values.map(val => [this.prefix+val.key, val.value]));
    }

}
