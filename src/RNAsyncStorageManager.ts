import AsyncStorage from "@react-native-async-storage/async-storage";
import {IStorageManager, StorageObject} from "@atomiqlabs/base";

export class RNAsyncStorageManager<T extends StorageObject> implements IStorageManager<T> {

    readonly prefix: string;

    constructor(asyncStoragePrefix: string) {
        this.prefix = asyncStoragePrefix;
    }

    init(): Promise<void> {
        return Promise.resolve();
    }

    data: { [p: string]: T } = {};

    async loadData(type: { new(data: any): T }): Promise<T[]> {
        const allKeys = await AsyncStorage.getAllKeys();
        const keys = allKeys
            .filter(key => key.startsWith(this.prefix));

        const values = await AsyncStorage.multiGet(keys);

        const prefixLength = this.prefix.length;
        this.data = {};
        const allData: T[] = [];
        values.forEach(([key, valueStr]) => {
            const value = JSON.parse(valueStr);
            const obj = new type(value);
            this.data[key.substring(prefixLength)] = obj;
            allData.push(obj);
        });
        return allData;
    }

    async removeData(hash: string): Promise<void> {
        delete this.data[hash];
        return AsyncStorage.removeItem(this.prefix + hash);
    }

    async removeDataArr(keys: string[]): Promise<void> {
        keys.forEach(key => delete this.data[key]);
        return AsyncStorage.multiRemove(keys.map(key => this.prefix + key));
    }

    async saveData(hash: string, object: T): Promise<void> {
        this.data[hash] = object;
        return AsyncStorage.setItem(this.prefix + hash, JSON.stringify(object.serialize()));
    }

    async saveDataArr(values: { id: string; object: T }[]): Promise<void> {
        values.forEach(val => this.data[val.id] = val.object);
        return AsyncStorage.multiSet(values.map(val => [this.prefix + val.id, JSON.stringify(val.object.serialize())]));
    }

}
