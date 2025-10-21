# atomiqlabs SDK react native AsyncStorage adapter

Storage adapter for atomiqlabs SDK to be used in the react-native environment, uses AsyncStorage as a storage backend.

## Installation

```
npm install @atomiqlabs/sdk
npm install @atomiqlabs/storage-rn-async
```

## Initializing a swapper

```typescript
import {RNAsyncStorageManager, RNAsyncUnifiedStorage} from "@atomiqlabs/storage-rn-async";
import {BitcoinNetwork} from "@atomiqlabs/sdk";

const swapper = Factory.newSwapper({
    chains: {
        SOLANA: {
            rpcUrl: solanaRpc //You can also pass Connection object here
        },
        STARKNET: {
            rpcUrl: starknetRpc //You can also pass Provider object here
        }
    },
    bitcoinNetwork: BitcoinNetwork.TESTNET, //or BitcoinNetwork.MAINNET - this also sets the network to use for Solana (solana devnet for bitcoin testnet) & Starknet (sepolia for bitcoin testnet)
    //The following lines are important for running in react-native,
    // because the SDK by default uses browser's Indexed DB (which is not available in RN)
    swapStorage: chainId => new RNAsyncUnifiedStorage("atomiq_SDK_CHAIN_"+chainId),
    chainStorageCtor: name => new RNAsyncStorageManager("atomiq_SDK_STORE_"+name),
});
```