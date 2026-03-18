import { X, Pencil }          from 'lucide-react'
import { Button }             from '@/components/ui/button'
import type { LoanProduct } from '@/types/loanProducts'

interface Props {
  open:     boolean
  product:  LoanProduct | null
  onClose:  () => void
  onEdit:   () => void
}

const formatNaira = (n: number) =>
  new Intl.NumberFormat('en-NG', {
    style: 'currency', currency: 'NGN', maximumFractionDigits: 0,
  }).format(n)

// Reusable detail row
const DetailRow = ({ label, value }: { label: string; value: string | number }) => (
  <div className="flex items-center justify-between py-2.5
                  border-b border-gray-50 dark:border-zinc-800 last:border-0">
    <span className="text-sm text-gray-500 dark:text-zinc-400">{label}</span>
    <span className="text-sm font-medium text-gray-900 dark:text-white">
      {value}
    </span>
  </div>
)

const LoanProductDetailPanel = ({ open, product, onClose, onEdit }: Props) => {
  if (!open || !product) return null

  return (
    <>
      <div
        className="fixed inset-0 bg-black/40 z-40"
        onClick={onClose}
      />

      <div className="fixed right-0 top-0 h-full w-full max-w-md
                      bg-white dark:bg-zinc-900 shadow-2xl z-50
                      flex flex-col overflow-hidden
                      animate-in slide-in-from-right duration-300">

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4
                        border-b border-gray-100 dark:border-zinc-800">
          <div>
            <h2 className="text-lg font-bold text-gray-900 dark:text-white">
              {product.name}
            </h2>
            <p className="text-xs text-gray-400 mt-0.5">
              Short name: {product.shortName}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              size="sm"
              onClick={onEdit}
              className="bg-orange-500 hover:bg-orange-600 text-white
                         cursor-pointer gap-1.5 h-8"
            >
              <Pencil className="w-3.5 h-3.5" />
              Edit
            </Button>
            <button
              onClick={onClose}
              className="p-2 rounded-lg text-gray-400 hover:text-gray-600
                         hover:bg-gray-100 dark:hover:bg-zinc-800"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-6">

          {/* Description */}
          {product.description && (
            <div className="p-3 rounded-lg bg-gray-50 dark:bg-zinc-800">
              <p className="text-sm text-gray-600 dark:text-zinc-300">
                {product.description}
              </p>
            </div>
          )}

          {/* Principal */}
          <div>
            <h3 className="text-xs font-semibold text-orange-600
                           dark:text-orange-400 uppercase tracking-wider mb-2">
              Principal
            </h3>
            <DetailRow label="Minimum"  value={formatNaira(product.minPrincipal)} />
            <DetailRow label="Default"  value={formatNaira(product.principal)}    />
            <DetailRow label="Maximum"  value={formatNaira(product.maxPrincipal)} />
          </div>

          {/* Repayments */}
          <div>
            <h3 className="text-xs font-semibold text-orange-600
                           dark:text-orange-400 uppercase tracking-wider mb-2">
              Repayment Terms
            </h3>
            <DetailRow
              label="Default Repayments"
              value={`${product.numberOfRepayments} ${product.repaymentFrequencyType.value}`}
            />
            <DetailRow
              label="Min Repayments"
              value={product.minNumberOfRepayments}
            />
            <DetailRow
              label="Max Repayments"
              value={product.maxNumberOfRepayments}
            />
            <DetailRow
              label="Repay Every"
              value={`${product.repaymentEvery} ${product.repaymentFrequencyType.value}`}
            />
          </div>

          {/* Interest */}
          <div>
            <h3 className="text-xs font-semibold text-orange-600
                           dark:text-orange-400 uppercase tracking-wider mb-2">
              Interest
            </h3>
            <DetailRow
              label="Default Rate"
              value={`${product.interestRatePerPeriod}% ${product.interestRateFrequencyType.value}`}
            />
            <DetailRow
              label="Min Rate"
              value={`${product.minInterestRatePerPeriod}%`}
            />
            <DetailRow
              label="Max Rate"
              value={`${product.maxInterestRatePerPeriod}%`}
            />
            <DetailRow
              label="Interest Type"
              value={product.interestType.value}
            />
            <DetailRow
              label="Amortization"
              value={product.amortizationType.value}
            />
          </div>

        </div>
      </div>
    </>
  )
}

export default LoanProductDetailPanel