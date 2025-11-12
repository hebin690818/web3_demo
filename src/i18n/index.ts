import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'

export const defaultNS = 'translation'

export const resources = {
  en: {
    translation: {
      title: 'Web3 Demo Starter',
      description: 'Connect your wallet and start building your dApp experience.',
      connect: 'Connect Wallet',
      disconnect: 'Disconnect',
      connected: 'Connected address',
      noWallet: 'No wallet connectors available',
      languageLabel: 'Language',
      connecting: 'Connecting…',
      connectionError: 'Connection failed, please try again.',
      walletConnectHint:
        'Configure VITE_WALLETCONNECT_PROJECT_ID in your environment file to enable WalletConnect.',
      networkSectionTitle: 'Networks',
      networkCurrent: 'Current network',
      networkSwitching: 'Switching…',
      networkError: 'Network switch failed.',
      contractSectionTitle: 'Contract Preview',
      contractValueLabel: 'Contract name',
      contractLoading: 'Fetching contract data…',
      contractError: 'Unable to load contract information.',
      contractNotConfigured:
        'Set the contract address for {{network}} in your environment file to enable contract preview.',
    },
  },
  zh: {
    translation: {
      title: 'Web3 示例项目',
      description: '连接你的钱包，开启去中心化应用之旅。',
      connect: '连接钱包',
      disconnect: '断开连接',
      connected: '当前连接地址',
      noWallet: '当前没有可用的钱包连接器',
      languageLabel: '界面语言',
      connecting: '连接中…',
      connectionError: '连接失败，请重试。',
      walletConnectHint:
        '请在环境变量中配置 VITE_WALLETCONNECT_PROJECT_ID 以启用 WalletConnect。',
      networkSectionTitle: '网络',
      networkCurrent: '当前网络',
      networkSwitching: '切换中…',
      networkError: '网络切换失败。',
      contractSectionTitle: '合约预览',
      contractValueLabel: '合约名称',
      contractLoading: '正在获取合约数据…',
      contractError: '无法加载合约信息。',
      contractNotConfigured:
        '请在环境变量中配置 {{network}} 的合约地址以启用合约预览。',
    },
  },
} as const

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    defaultNS,
    interpolation: {
      escapeValue: false,
    },
    detection: {
      order: ['localStorage', 'navigator', 'htmlTag'],
      caches: ['localStorage'],
    },
  })

export const supportedLanguages = Object.keys(resources)

export default i18n

