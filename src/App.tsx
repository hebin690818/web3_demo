import { useEffect, useMemo, useState } from 'react'
import { ConnectButton } from '@rainbow-me/rainbowkit'
import { useTranslation } from 'react-i18next'
import {
  useAccount,
  useDisconnect,
  useChainId,
  useReadContract,
  useSwitchChain,
} from 'wagmi'
import { supportedLanguages } from './i18n'
import {
  getDemoContractConfig,
  hasDemoContractForChain,
} from './lib/contracts/demo'
import { isWalletConnectEnabled, wagmiConfig } from './lib/wagmi'

function App() {
  const { t, i18n } = useTranslation()
  const { address, isConnected } = useAccount()
  const { disconnect } = useDisconnect()
  const chainId = useChainId()
  const {
    chains: switchChains,
    switchChain,
    isPending: isSwitching,
    error: switchError,
  } = useSwitchChain()
  const availableChains =
    switchChains && switchChains.length > 0 ? switchChains : wagmiConfig.chains
  const [selectedChainId, setSelectedChainId] = useState<number>(
    availableChains[0]?.id ?? wagmiConfig.chains[0].id,
  )

  useEffect(() => {
    if (chainId != null && chainId !== selectedChainId) {
      setSelectedChainId(chainId)
    }
  }, [chainId, selectedChainId])

  const handleSelectChain = (targetChainId: number) => {
    setSelectedChainId(targetChainId)
    if (isConnected && switchChain) {
      switchChain({ chainId: targetChainId })
    }
  }

  const demoContractConfig = useMemo(
    () => getDemoContractConfig(selectedChainId),
    [selectedChainId],
  )

  const {
    data: contractName,
    isPending: isContractLoading,
    error: contractError,
  } = useReadContract({
    abi: demoContractConfig?.abi ?? ([] as const),
    address:
      demoContractConfig?.address ??
      '0x0000000000000000000000000000000000000000',
    functionName: 'name',
    chainId: selectedChainId,
    query: {
      enabled: hasDemoContractForChain(selectedChainId),
      staleTime: 1_000 * 60,
    },
  })

  const contractNameText = useMemo(() => {
    if (contractName == null) return '—'
    if (typeof contractName === 'string') return contractName
    if (Array.isArray(contractName)) {
      return contractName.map((item) => String(item)).join(', ')
    }
    return String(contractName)
  }, [contractName])

  const activeLanguage = useMemo(
    () =>
      supportedLanguages.find((lng) => lng === i18n.resolvedLanguage) ??
      i18n.language,
    [i18n.resolvedLanguage, i18n.language],
  )

  const displayAddress = useMemo(() => {
    if (!address) return ''
    return `${address.slice(0, 6)}...${address.slice(-4)}`
  }, [address])

  const contractNetworkName =
    availableChains.find((chain) => chain.id === selectedChainId)?.name ??
    'Unknown'
  const contractConfigured = hasDemoContractForChain(selectedChainId)

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="border-b border-slate-800">
        <div className="mx-auto flex max-w-5xl flex-col gap-4 px-4 py-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              {t('title')}
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-slate-300 sm:text-base">
              {t('description')}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs uppercase tracking-wide text-slate-400 sm:text-sm">
              {t('languageLabel')}
            </span>
            <div className="flex gap-2">
              {supportedLanguages.map((lng) => (
                <button
                  key={lng}
                  type="button"
                  onClick={() => i18n.changeLanguage(lng)}
                  className={`rounded-full border px-3 py-1 text-sm transition ${
                    lng === activeLanguage
                      ? 'border-emerald-500 bg-emerald-500/10 text-emerald-300'
                      : 'border-slate-700 bg-slate-900 hover:border-slate-500'
                  }`}
                >
                  {lng.toUpperCase()}
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto flex max-w-5xl flex-1 flex-col items-center justify-center px-4 py-16">
        <div className="w-full max-w-xl space-y-6 rounded-2xl border border-slate-800 bg-slate-900/60 p-8 shadow-2xl shadow-emerald-500/10">
          {isConnected ? (
            <div className="flex flex-col gap-4">
              <div className="rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-emerald-200">
                <p className="text-sm font-medium uppercase tracking-wider text-emerald-300">
                  {t('connected')}
                </p>
                <p className="mt-1 font-mono text-lg">{displayAddress}</p>
              </div>
              <button
                type="button"
                className="w-full rounded-lg bg-emerald-500 px-4 py-2 text-center font-semibold text-slate-950 transition hover:bg-emerald-400"
                onClick={() => disconnect()}
              >
                {t('disconnect')}
              </button>
              <ConnectButton showBalance={false} chainStatus="icon" />
            </div>
          ) : (
            <div className="space-y-3">
              <ConnectButton showBalance={false} chainStatus="icon" />
              {!isWalletConnectEnabled && (
                <p className="text-xs text-slate-400">{t('walletConnectHint')}</p>
              )}
            </div>
          )}
        </div>
        <div className="w-full max-w-xl space-y-4 rounded-2xl border border-slate-800 bg-slate-900/60 p-8 shadow-2xl shadow-emerald-500/10">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-slate-100">
              {t('networkSectionTitle')}
            </h2>
            <span className="text-xs uppercase tracking-wider text-slate-400">
              {t('networkCurrent')}: {contractNetworkName}
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {availableChains.map((chain) => {
              const isActive = chain.id === selectedChainId
              return (
                <button
                  key={chain.id}
                  type="button"
                  className={`rounded-full border px-3 py-1 text-sm transition ${
                    isActive
                      ? 'border-sky-500 bg-sky-500/10 text-sky-300'
                      : 'border-slate-700 bg-slate-900 hover:border-slate-500'
                  }`}
                  disabled={isSwitching && isActive}
                  onClick={() => handleSelectChain(chain.id)}
                >
                  {chain.name}
                </button>
              )
            })}
          </div>
          {isSwitching && (
            <p className="text-xs text-slate-400">{t('networkSwitching')}</p>
          )}
          {switchError && (
            <p className="text-sm text-rose-400">
              {switchError.message ?? t('networkError')}
            </p>
          )}
        </div>
        <div className="w-full max-w-xl space-y-4 rounded-2xl border border-slate-800 bg-slate-900/60 p-8 shadow-2xl shadow-emerald-500/10">
          <h2 className="text-xl font-semibold text-slate-100">
            {t('contractSectionTitle')}
          </h2>
          {contractConfigured ? (
            <div className="rounded-lg border border-slate-700 bg-slate-800 px-4 py-3">
              {isContractLoading ? (
                <p className="text-sm text-slate-300">{t('contractLoading')}</p>
              ) : contractError ? (
                <p className="text-sm text-rose-400">{t('contractError')}</p>
              ) : (
                <div>
                  <p className="text-xs uppercase tracking-wider text-slate-400">
                    {t('contractValueLabel')}
                  </p>
                  <p className="mt-1 text-lg font-medium text-emerald-200">
                    {contractNameText}
                  </p>
                </div>
              )}
            </div>
          ) : (
            <p className="rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-sm text-slate-300">
              {t('contractNotConfigured', { network: contractNetworkName })}
            </p>
          )}
        </div>
      </main>
    </div>
  )
}

export default App
