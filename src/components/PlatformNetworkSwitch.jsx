import {useLocale} from '../i18n/LocaleProvider.jsx';
import { PLATFORM_NETWORKS } from '../config/platform'

export default function PlatformNetworkSwitch({
  value,
  onChange,
}) {const {t:tr}=useLocale();
  return (
    <div
      className="platform-network-switch"
      aria-label="SICRETY Platform network"
    >
      {Object.values(PLATFORM_NETWORKS).map((network) => (
        <button
          key={network.key}
          type="button"
          className={value === network.key ? 'active' : ''}
          onClick={() => onChange(network.key)}
        >
          <b>{tr(network.label)}</b>
          <small>{network.chainId}</small>
        </button>
      ))}
    </div>
  )
}
