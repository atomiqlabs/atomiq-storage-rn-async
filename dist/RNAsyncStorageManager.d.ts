import { IStorageManager, StorageObject } from "@atomiqlabs/base";
/**
 * React Native AsyncStorage implementation of IStorageManager.
 * Persists StorageObject instances using React Native's AsyncStorage.
 *
 * @typeParam T - Type of StorageObject to manage
 */
export declare class RNAsyncStorageManager<T extends StorageObject = StorageObject> implements IStorageManager<T> {
    /** Key prefix used to namespace storage entries */
    readonly prefix: string;
    /**
     * Creates a new RNAsyncStorageManager instance
     * @param asyncStoragePrefix - Prefix added to all keys to avoid collisions with other data
     */
    constructor(asyncStoragePrefix: string);
    /** @inheritDoc */
    init(): Promise<void>;
    /** @inheritDoc */
    data: {
        [p: string]: T;
    };
    /** @inheritDoc */
    loadData(type: {
        new (data: any): T;
    }): Promise<T[]>;
    /** @inheritDoc */
    removeData(hash: string): Promise<void>;
    /** @inheritDoc */
    removeDataArr(keys: string[]): Promise<void>;
    /** @inheritDoc */
    saveData(hash: string, object: T): Promise<void>;
    /** @inheritDoc */
    saveDataArr(values: {
        id: string;
        object: T;
    }[]): Promise<void>;
}
