import Icon from './Icon.jsx'
import { useStore } from '../context/StoreContext.jsx'

export default function Toast() {
  const { toast } = useStore()
  if (!toast) return null
  return (
    <div
      key={toast.id}
      className="toast-in fixed bottom-24 left-1/2 z-[90] flex -translate-x-1/2 items-center gap-3 bg-charcoal px-6 py-4 text-sm text-ivory shadow-card lg:bottom-10"
      role="status"
    >
      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gold text-ivory">
        <Icon name="check" size={11} strokeWidth={2.5} />
      </span>
      {toast.msg}
    </div>
  )
}
