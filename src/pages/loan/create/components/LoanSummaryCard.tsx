import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { CreateLoanFormValues } from '../schema/createLoan'
// import type { CreateLoanFormValues } from '../schema/createLoan.schema'

interface Props {
  values: Partial<CreateLoanFormValues>
}

const formatNaira = (amount: number) =>
  new Intl.NumberFormat('en-NG', {
    style:    'currency',
    currency: 'NGN',
    maximumFractionDigits: 0,
  }).format(amount)

const frequencyLabel: Record<number, string> = {
  0: 'Days',
  1: 'Weeks',
  2: 'Months',
  3: 'Years',
}

const LoanSummaryCard = ({ values }: Props) => {
  const {
    principal             = 0,
    numberOfRepayments    = 0,
    interestRatePerPeriod = 0,
    repaymentFrequencyType = 2,
    clientName,
  } = values

  // Simple flat interest calculation for preview
  const totalInterest    = (principal * interestRatePerPeriod * numberOfRepayments) / 100
  const totalRepayment   = principal + totalInterest
  const monthlyPayment   = numberOfRepayments > 0
    ? totalRepayment / numberOfRepayments
    : 0

  const freq = frequencyLabel[repaymentFrequencyType] || 'Months'

  return (
    <Card className="border-orange-100 dark:border-orange-500/20
                     bg-orange-50/50 dark:bg-orange-500/5 shadow-sm sticky top-6">
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-semibold text-orange-700
                               dark:text-orange-400 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
          Loan Summary Preview
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-3">
        {clientName && (
          <div className="pb-3 border-b border-orange-100 dark:border-orange-500/20">
            <p className="text-xs text-gray-400 dark:text-zinc-500">Client</p>
            <p className="text-sm font-semibold text-gray-900 dark:text-white">
              {clientName}
            </p>
          </div>
        )}

        {[
          { label: 'Loan Amount',        value: principal > 0 ? formatNaira(principal) : '—'                   },
          { label: 'Interest Rate',       value: interestRatePerPeriod > 0 ? `${interestRatePerPeriod}% per ${freq}` : '—' },
          { label: 'Repayment Period',    value: numberOfRepayments > 0 ? `${numberOfRepayments} ${freq}` : '—' },
          { label: 'Monthly Payment',     value: monthlyPayment > 0 ? formatNaira(monthlyPayment) : '—'         },
          { label: 'Total Interest',      value: totalInterest > 0 ? formatNaira(totalInterest) : '—'           },
          { label: 'Total Repayment',     value: totalRepayment > 0 ? formatNaira(totalRepayment) : '—'         },
        ].map((row) => (
          <div key={row.label} className="flex items-center justify-between">
            <span className="text-xs text-gray-500 dark:text-zinc-400">
              {row.label}
            </span>
            <span className="text-sm font-medium text-gray-900 dark:text-white">
              {row.value}
            </span>
          </div>
        ))}

        {totalRepayment > 0 && (
          <div className="pt-3 mt-2 border-t border-orange-200
                          dark:border-orange-500/20">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-orange-700
                               dark:text-orange-400">
                Total to Repay
              </span>
              <span className="text-base font-bold text-orange-600
                               dark:text-orange-400">
                {formatNaira(totalRepayment)}
              </span>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export default LoanSummaryCard