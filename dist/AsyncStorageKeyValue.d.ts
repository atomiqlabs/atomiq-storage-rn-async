import { IKeyValueStorage } from "@atomiqlabs/storage-memory-indexed-kv";
export declare class AsyncStorageKeyValue implements IKeyValueStorage<true> {
    async: true;
    prefix: string;
    constructor(prefix: string);
    init(): Promise<void>;
    getKeys(): Promise<string[]>;
    get(key: string): Promise<string>;
    getAll(keys: string[]): Promise<(string | null)[]>;
    remove(key: string): Promise<void>;
    removeAll(keys: string[]): Promise<void>;
    set(key: string, value: string): Promise<void>;
    setAll(values: {
        key: string;
        value: string;
    }[]): Promise<void>;
}
