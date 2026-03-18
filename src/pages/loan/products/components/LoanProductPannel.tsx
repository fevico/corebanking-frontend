import { useEffect }   from 'react'
import { useForm }     from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { X, Loader2 }  from 'lucide-react'
import { Button }      from '@/components/ui/button'
import { Input }       from '@/components/ui/input'
import { Label }       from '@/components/ui/label'
import {
  useCreateLoanProductMutation,
  useUpdateLoanProductMutation,
} from '@/services/loansApi'
import type { LoanProduct } from '@/types/loanProducts'
import { loanProductSchema, type LoanProductFormValues } from '../schema/loanProductSchema'

interface Props {
  open:     boolean
  onClose:  () => void
  product?: LoanProduct | null   // if provided = edit mode
}

const defaultVals: LoanProductFormValues = {
  name:                      '',
  shortName:                 '',
  description:               '',
  currencyCode:              'NGN',
  digitsAfterDecimal:        2,
  principal:                 0,
  minPrincipal:              0,
  maxPrincipal:              0,
  numberOfRepayments:        0,
  minNumberOfRepayments:     0,
  maxNumberOfRepayments:     0,
  repaymentEvery:            1,
  repaymentFrequencyType:    2,
  interestRatePerPeriod:     0,
  minInterestRatePerPeriod:  0,
  maxInterestRatePerPeriod:  0,
  interestRateFrequencyType: 2,
  amortizationType:          1,
  interestType:              1,
  inArrearsTolerance:        0,
}

// ── Reusable field wrapper ─────────────────────────────────────────
const Field = ({
  label, required = false, error, children,
}: {
  label: string; required?: boolean; error?: string; children: React.ReactNode
}) => (
  <div className="space-y-1.5">
    <Label className="text-gray-700 dark:text-gray-300 font-medium text-sm">
      {label} {required && <span className="text-red-500">*</span>}
    </Label>
    {children}
    {error && <p className="text-red-500 text-xs">{error}</p>}
  </div>
)

const inputCls = `h-9 border-gray-200 dark:border-zinc-700 dark:bg-zinc-800
                  dark:text-white focus-visible:ring-orange-500 text-sm`

const selectCls = `w-full h-9 px-3 rounded-md border border-gray-200
                   dark:border-zinc-700 bg-white dark:bg-zinc-800
                   text-gray-900 dark:text-white text-sm
                   focus:outline-none focus:ring-2 focus:ring-orange-500`

const LoanProductPanel = ({ open, onClose, product }: Props) => {
  const isEdit = !!product

  const [createProduct, { isLoading: creating }] = useCreateLoanProductMutation()
  const [updateProduct, { isLoading: updating }] = useUpdateLoanProductMutation()
  const isLoading = creating || updating

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<LoanProductFormValues>({
    resolver:      zodResolver(loanProductSchema),
    defaultValues: defaultVals,
  })

  // Populate form when editing
  useEffect(() => {
    if (product) {
      reset({
        name:                      product.name,
        shortName:                 product.shortName,
        description:               product.description,
        currencyCode:              product.currency.code,
        digitsAfterDecimal:        product.currency.decimalPlaces,
        principal:                 product.principal,
        minPrincipal:              product.minPrincipal,
        maxPrincipal:              product.maxPrincipal,
        numberOfRepayments:        product.numberOfRepayments,
        minNumberOfRepayments:     product.minNumberOfRepayments,
        maxNumberOfRepayments:     product.maxNumberOfRepayments,
        repaymentEvery:            product.repaymentEvery,
        repaymentFrequencyType:    product.repaymentFrequencyType.id,
        interestRatePerPeriod:     product.interestRatePerPeriod,
        minInterestRatePerPeriod:  product.minInterestRatePerPeriod,
        maxInterestRatePerPeriod:  product.maxInterestRatePerPeriod,
        interestRateFrequencyType: product.interestRateFrequencyType.id,
        amortizationType:          product.amortizationType.id,
        interestType:              product.interestType.id,
        inArrearsTolerance:        0,
      })
    } else {
      reset(defaultVals)
    }
  }, [product, reset])

  const onSubmit = async (values: LoanProductFormValues) => {
    try {
      const payload = {
        ...values,
        locale:     'en',
        dateFormat: 'yyyy-MM-dd',
      }
      if (isEdit) {
        await updateProduct({ id: product!.id, body: payload }).unwrap()
      } else {
        await createProduct(payload).unwrap()
      }
      onClose()
    } catch (err) {
      console.error('Loan product save failed:', err)
    }
  }

  // Don't render if closed
  if (!open) return null

  return (
    <>
      {/* ── Backdrop ──────────────────────────────────────────── */}
      <div
        className="fixed inset-0 bg-black/40 z-40 transition-opacity"
        onClick={onClose}
      />

      {/* ── Panel ─────────────────────────────────────────────── */}
      <div className="fixed right-0 top-0 h-full w-full max-w-xl
                      bg-white dark:bg-zinc-900 shadow-2xl z-50
                      flex flex-col overflow-hidden
                      animate-in slide-in-from-right duration-300">

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4
                        border-b border-gray-100 dark:border-zinc-800 shrink-0">
          <div>
            <h2 className="text-lg font-bold text-gray-900 dark:text-white">
              {isEdit ? 'Edit Loan Product' : 'New Loan Product'}
            </h2>
            <p className="text-xs text-gray-400 dark:text-zinc-500 mt-0.5">
              {isEdit
                ? `Editing: ${product?.name}`
                : 'Create a new loan product for customers'
              }
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-gray-400 hover:text-gray-600
                       hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable form body */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex-1 overflow-y-auto px-6 py-5 space-y-6"
        >

          {/* ── Section: Basic Info ─────────────────────────── */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-orange-600
                           dark:text-orange-400 uppercase tracking-wider">
              Basic Information
            </h3>

            <div className="grid grid-cols-2 gap-4">
              <Field
                label="Product Name"
                required
                error={errors.name?.message}
              >
                <Input
                  placeholder="e.g. Personal Loan"
                  className={inputCls}
                  {...register('name')}
                />
              </Field>

              <Field
                label="Short Name"
                required
                error={errors.shortName?.message}
              >
                <Input
                  placeholder="e.g. PL"
                  maxLength={4}
                  className={inputCls}
                  {...register('shortName')}
                />
              </Field>
            </div>

            <Field label="Description" error={errors.description?.message}>
              <textarea
                rows={2}
                placeholder="Brief description of this loan product..."
                className="w-full px-3 py-2 rounded-md border border-gray-200
                           dark:border-zinc-700 bg-white dark:bg-zinc-800
                           text-gray-900 dark:text-white text-sm resize-none
                           focus:outline-none focus:ring-2 focus:ring-orange-500
                           placeholder:text-gray-400"
                {...register('description')}
              />
            </Field>

            <div className="grid grid-cols-2 gap-4">
              <Field label="Currency" required error={errors.currencyCode?.message}>
                <select
                  className={selectCls}
                  {...register('currencyCode')}
                >
                  <option value="NGN">NGN — Nigerian Naira</option>
                  <option value="USD">USD — US Dollar</option>
                  <option value="GBP">GBP — British Pound</option>
                </select>
              </Field>

              <Field
                label="Decimal Places"
                error={errors.digitsAfterDecimal?.message}
              >
                <Input
                  type="number"
                  className={inputCls}
                  {...register('digitsAfterDecimal', { valueAsNumber: true })}
                />
              </Field>
            </div>
          </div>

          {/* ── Section: Principal ──────────────────────────── */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-orange-600
                           dark:text-orange-400 uppercase tracking-wider">
              Principal Amount (₦)
            </h3>

            <div className="grid grid-cols-3 gap-3">
              <Field
                label="Minimum"
                required
                error={errors.minPrincipal?.message}
              >
                <Input
                  type="number"
                  placeholder="50000"
                  className={inputCls}
                  {...register('minPrincipal', { valueAsNumber: true })}
                />
              </Field>

              <Field
                label="Default"
                required
                error={errors.principal?.message}
              >
                <Input
                  type="number"
                  placeholder="500000"
                  className={inputCls}
                  {...register('principal', { valueAsNumber: true })}
                />
              </Field>

              <Field
                label="Maximum"
                required
                error={errors.maxPrincipal?.message}
              >
                <Input
                  type="number"
                  placeholder="5000000"
                  className={inputCls}
                  {...register('maxPrincipal', { valueAsNumber: true })}
                />
              </Field>
            </div>
          </div>

          {/* ── Section: Repayments ─────────────────────────── */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-orange-600
                           dark:text-orange-400 uppercase tracking-wider">
              Repayment Terms
            </h3>

            <div className="grid grid-cols-3 gap-3">
              <Field
                label="Min Repayments"
                required
                error={errors.minNumberOfRepayments?.message}
              >
                <Input
                  type="number"
                  placeholder="3"
                  className={inputCls}
                  {...register('minNumberOfRepayments', { valueAsNumber: true })}
                />
              </Field>

              <Field
                label="Default"
                required
                error={errors.numberOfRepayments?.message}
              >
                <Input
                  type="number"
                  placeholder="12"
                  className={inputCls}
                  {...register('numberOfRepayments', { valueAsNumber: true })}
                />
              </Field>

              <Field
                label="Max Repayments"
                required
                error={errors.maxNumberOfRepayments?.message}
              >
                <Input
                  type="number"
                  placeholder="36"
                  className={inputCls}
                  {...register('maxNumberOfRepayments', { valueAsNumber: true })}
                />
              </Field>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Field
                label="Repay Every"
                error={errors.repaymentEvery?.message}
              >
                <Input
                  type="number"
                  placeholder="1"
                  className={inputCls}
                  {...register('repaymentEvery', { valueAsNumber: true })}
                />
              </Field>

              <Field label="Frequency">
                <select
                  className={selectCls}
                  {...register('repaymentFrequencyType', { valueAsNumber: true })}
                >
                  <option value={0}>Daily</option>
                  <option value={1}>Weekly</option>
                  <option value={2}>Monthly</option>
                  <option value={3}>Yearly</option>
                </select>
              </Field>
            </div>
          </div>

          {/* ── Section: Interest ───────────────────────────── */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-orange-600
                           dark:text-orange-400 uppercase tracking-wider">
              Interest Settings
            </h3>

            <div className="grid grid-cols-3 gap-3">
              <Field
                label="Min Rate (%)"
                required
                error={errors.minInterestRatePerPeriod?.message}
              >
                <Input
                  type="number"
                  step="0.1"
                  placeholder="1"
                  className={inputCls}
                  {...register('minInterestRatePerPeriod', { valueAsNumber: true })}
                />
              </Field>

              <Field
                label="Default Rate (%)"
                required
                error={errors.interestRatePerPeriod?.message}
              >
                <Input
                  type="number"
                  step="0.1"
                  placeholder="3.5"
                  className={inputCls}
                  {...register('interestRatePerPeriod', { valueAsNumber: true })}
                />
              </Field>

              <Field
                label="Max Rate (%)"
                required
                error={errors.maxInterestRatePerPeriod?.message}
              >
                <Input
                  type="number"
                  step="0.1"
                  placeholder="10"
                  className={inputCls}
                  {...register('maxInterestRatePerPeriod', { valueAsNumber: true })}
                />
              </Field>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <Field label="Rate Frequency">
                <select
                  className={selectCls}
                  {...register('interestRateFrequencyType', { valueAsNumber: true })}
                >
                  <option value={2}>Per Month</option>
                  <option value={3}>Per Year</option>
                </select>
              </Field>

              <Field label="Interest Type">
                <select
                  className={selectCls}
                  {...register('interestType', { valueAsNumber: true })}
                >
                  <option value={0}>Declining Balance</option>
                  <option value={1}>Flat</option>
                </select>
              </Field>

              <Field label="Amortization">
                <select
                  className={selectCls}
                  {...register('amortizationType', { valueAsNumber: true })}
                >
                  <option value={1}>Equal Installments</option>
                  <option value={0}>Equal Principal</option>
                </select>
              </Field>
            </div>

            <Field
              label="In Arrears Tolerance (₦)"
              error={errors.inArrearsTolerance?.message}
            >
              <Input
                type="number"
                placeholder="0"
                className={inputCls}
                {...register('inArrearsTolerance', { valueAsNumber: true })}
              />
            </Field>
          </div>

        </form>

        {/* Footer — action buttons */}
        <div className="flex items-center justify-between px-6 py-4
                        border-t border-gray-100 dark:border-zinc-800 shrink-0">
          <Button
            type="button"
            variant="outline"
            onClick={onClose}
            className="cursor-pointer border-gray-200 dark:border-zinc-700"
          >
            Cancel
          </Button>

          <Button
            type="submit"
            form="loan-product-form"
            disabled={isLoading}
            onClick={handleSubmit(onSubmit)}
            className="bg-orange-500 hover:bg-orange-600 text-white
                       font-semibold cursor-pointer gap-2 disabled:opacity-60"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Saving...
              </>
            ) : (
              isEdit ? 'Save Changes' : 'Create Product'
            )}
          </Button>
        </div>
      </div>
    </>
  )
}

export default LoanProductPanel