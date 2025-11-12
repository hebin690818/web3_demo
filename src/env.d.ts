interface ImportMetaEnv {
  readonly VITE_WALLETCONNECT_PROJECT_ID?: string
  readonly VITE_DEMO_CONTRACT_ADDRESS_ETH_MAINNET?: string
  readonly VITE_DEMO_CONTRACT_ADDRESS_ETH_SEPOLIA?: string
  readonly VITE_DEMO_CONTRACT_ADDRESS_BSC?: string
  readonly VITE_DEMO_CONTRACT_ADDRESS_BSC_TESTNET?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

