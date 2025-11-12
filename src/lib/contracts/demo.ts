import type { Address } from 'viem'
import demoContractAbi from './demoAbi.json'

const rawAddresses: Partial<Record<number, string | undefined>> = {
  1: import.meta.env.VITE_DEMO_CONTRACT_ADDRESS_ETH_MAINNET,
  11155111: import.meta.env.VITE_DEMO_CONTRACT_ADDRESS_ETH_SEPOLIA,
  56: import.meta.env.VITE_DEMO_CONTRACT_ADDRESS_BSC,
  97: import.meta.env.VITE_DEMO_CONTRACT_ADDRESS_BSC_TESTNET,
}

const contractAddressByChain = Object.entries(rawAddresses).reduce<
  Partial<Record<number, Address>>
>((acc, [chainId, value]) => {
  if (typeof value === 'string' && value.length > 0) {
    acc[Number(chainId)] = value as Address
  }
  return acc
}, {})

export const getDemoContractConfig = (chainId?: number) => {
  if (!chainId) return null
  const address = contractAddressByChain[chainId]
  if (!address) return null
  return {
    address,
    abi: demoContractAbi,
  } as const
}

export const hasDemoContractForChain = (chainId?: number) =>
  getDemoContractConfig(chainId) !== null

export const configuredContractChainIds = Object.keys(
  contractAddressByChain,
).map((id) => Number(id))

