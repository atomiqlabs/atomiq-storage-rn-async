import {IKeyValueStorage} from "@atomiqlabs/storage-memory-indexed-kv";
import AsyncStorage from "@react-native-async-storage/async-storage";

export class AsyncStorageKeyValue implements IKeyValueStorage<true> {
    async: true;

    prefix: string;

    constructor(prefix: string) {
        this.prefix = prefix;
    }

    init(): Promise<void> {
        return Promise.resolve();
    }

    async getKeys(): Promise<string[]> {
        const keys = await AsyncStorage.getAllKeys();
        const prefixLength = this.prefix.length;
        return keys
            .filter(key => key.startsWith(this.prefix))
            .map(key => key.substring(prefixLength));
    }

    get(key: string): Promise<string> {
        return AsyncStorage.getItem(this.prefix+key);
    }

    async getAll(keys: string[]): Promise<(string | null)[]> {
        const storageKeys = keys.map(key => this.prefix+key);
        const result = new Map(await AsyncStorage.multiGet(storageKeys));
        return storageKeys.map(key => result.get(key));
    }

    remove(key: string): Promise<void> {
        return AsyncStorage.removeItem(this.prefix+key);
    }

    removeAll(keys: string[]): Promise<void> {
        return AsyncStorage.multiRemove(keys.map(key => this.prefix+key));
    }

    set(key: string, value: string): Promise<void> {
        return AsyncStorage.setItem(this.prefix+key, value);
    }

    setAll(values: { key: string; value: string }[]): Promise<void> {
        return AsyncStorage.multiSet(values.map(val => [this.prefix+val.key, val.value]));
    }

}
