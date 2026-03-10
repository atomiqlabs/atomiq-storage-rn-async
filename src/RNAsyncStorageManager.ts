import AsyncStorage from "@react-native-async-storage/async-storage";
import {IStorageManager, StorageObject} from "@atomiqlabs/base";

/**
 * React Native AsyncStorage implementation of IStorageManager.
 * Persists StorageObject instances using React Native's AsyncStorage.
 *
 * @typeParam T - Type of StorageObject to manage
 */
export class RNAsyncStorageManager<T extends StorageObject = StorageObject> implements IStorageManager<T> {

    /** Key prefix used to namespace storage entries */
    readonly prefix: string;

    /**
     * Creates a new RNAsyncStorageManager instance
     * @param asyncStoragePrefix - Prefix added to all keys to avoid collisions with other data
     */
    constructor(asyncStoragePrefix: string) {
        this.prefix = asyncStoragePrefix;
    }

    /** @inheritDoc */
    init(): Promise<void> {
        return Promise.resolve();
    }

    /** @inheritDoc */
    data: { [p: string]: T } = {};

    /** @inheritDoc */
    async loadData(type: { new(data: any): T }): Promise<T[]> {
        const allKeys = await AsyncStorage.getAllKeys();
        const keys = allKeys
            .filter(key => key.startsWith(this.prefix));

        const values = await AsyncStorage.multiGet(keys);

        const prefixLength = this.prefix.length;
        this.data = {};
        const allData: T[] = [];
        values.forEach(([key, valueStr]) => {
            if(valueStr==null) return;
            const value = JSON.parse(valueStr);
            const obj = new type(value);
            this.data[key.substring(prefixLength)] = obj;
            allData.push(obj);
        });
        return allData;
    }

    /** @inheritDoc */
    async removeData(hash: string): Promise<void> {
        delete this.data[hash];
        return AsyncStorage.removeItem(this.prefix + hash);
    }

    /** @inheritDoc */
    async removeDataArr(keys: string[]): Promise<void> {
        keys.forEach(key => delete this.data[key]);
        return AsyncStorage.multiRemove(keys.map(key => this.prefix + key));
    }

    /** @inheritDoc */
    async saveData(hash: string, object: T): Promise<void> {
        this.data[hash] = object;
        return AsyncStorage.setItem(this.prefix + hash, JSON.stringify(object.serialize()));
    }

    /** @inheritDoc */
    async saveDataArr(values: { id: string; object: T }[]): Promise<void> {
        values.forEach(val => this.data[val.id] = val.object);
        return AsyncStorage.multiSet(values.map(val => [this.prefix + val.id, JSON.stringify(val.object.serialize())]));
    }

}
