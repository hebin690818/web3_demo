import { getDefaultConfig } from '@rainbow-me/rainbowkit'
import { createConfig, http } from 'wagmi'
import { bsc, bscTestnet, mainnet, sepolia } from 'wagmi/chains'
import { coinbaseWallet, injected } from '@wagmi/connectors'

const chains = [mainnet, sepolia, bsc, bscTestnet] as const
const transports = {
  [mainnet.id]: http(),
  [sepolia.id]: http(),
  [bsc.id]: http(),
  [bscTestnet.id]: http(),
} as const

const walletConnectProjectId = import.meta.env.VITE_WALLETCONNECT_PROJECT_ID

export const isWalletConnectEnabled =
  typeof walletConnectProjectId === 'string' &&
  walletConnectProjectId.length > 0

export const wagmiConfig = isWalletConnectEnabled
  ? getDefaultConfig({
      appName: 'Demo DApp',
      projectId: walletConnectProjectId!,
      chains,
      transports,
      ssr: false,
    })
  : createConfig({
      chains,
      transports,
      connectors: [
        injected(),
        coinbaseWallet({
          appName: 'Demo DApp',
        }),
      ],
      ssr: false,
    })

