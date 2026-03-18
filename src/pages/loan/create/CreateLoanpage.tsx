import { useState }      from 'react'
import { useForm }       from 'react-hook-form'
import { zodResolver }   from '@hookform/resolvers/zod'
import { useNavigate }   from 'react-router-dom'
import { ArrowLeft, Loader2, CheckCircle } from 'lucide-react'
import { Button }   from '@/components/ui/button'
import { Input }    from '@/components/ui/input'
import { Label }    from '@/components/ui/label'
import { Card, CardContent } from '@/components/ui/card'
import FormSection     from './components/FormSection'
import LoanSummaryCard from './components/LoanSummaryCard'
import { useGetClientsQuery, useGetLoanProductsQuery, useGetStaffQuery } from '@/services/clientApi'
import { createLoanSchema, type CreateLoanFormValues } from './schema/createLoan'
import { useCreateLoanMutation } from '@/services/loansApi'

// ── Helper — today's date as YYYY-MM-DD ────────────────────────────
const today = () => new Date().toISOString().split('T')[0]

const CreateLoanPage = () => {
  const navigate = useNavigate()
  const [submitted, setSubmitted] = useState(false)

  // ── RTK Query ──────────────────────────────────────────────────
  const [createLoan, { isLoading }]  = useCreateLoanMutation()
  const { data: clients = { pageItems: [] } } = useGetClientsQuery({})
  const { data: staffList = [] }              = useGetStaffQuery()
  const { data: loanProducts = [] }           = useGetLoanProductsQuery()

  // ── Form setup ─────────────────────────────────────────────────
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<CreateLoanFormValues, any, CreateLoanFormValues>({
    resolver: zodResolver(createLoanSchema),
    defaultValues: {
      repaymentEvery:         1,
      repaymentFrequencyType: 2,
      interestType:           1,
      amortizationType:       1,
      submittedOnDate:        today(),
        clientId:               0,
    clientName:             '',
    productId:              0,
    principal:              0,
    numberOfRepayments:     0,
    interestRatePerPeriod:  0,
    expectedDisbursementDate: '',
    },
  })

  // Watch values for live summary preview
  const watchedValues = watch()

  // ── When product is selected — auto fill interest rate ─────────
  const handleProductChange = (productId: number) => {
    setValue('productId', productId)
    const product = loanProducts.find((p: any) => p.id === productId)
    if (product) {
      setValue('interestRatePerPeriod', product.interestRatePerPeriod)
      setValue('numberOfRepayments',    product.numberOfRepayments)
      setValue('principal',             product.principal)
    }
  }

  // ── Submit ─────────────────────────────────────────────────────
  const onSubmit = async (values: CreateLoanFormValues) => {
    try {
      await createLoan({
        clientId:               values.clientId,
        productId:              values.productId,
        principal:              values.principal,
        numberOfRepayments:     values.numberOfRepayments,
        repaymentEvery:         values.repaymentEvery,
        repaymentFrequencyType: values.repaymentFrequencyType,
        interestRatePerPeriod:  values.interestRatePerPeriod,
        interestType:           values.interestType,
        amortizationType:       values.amortizationType,
        expectedDisbursementDate: values.expectedDisbursementDate,
        submittedOnDate:          values.submittedOnDate,
        loanOfficerId:            values.loanOfficerId,
        loanPurpose:              values.loanPurpose,
        locale:                   'en',
        dateFormat:               'yyyy-MM-dd',
      }).unwrap()

      setSubmitted(true)

    } catch (err) {
      console.error('Create loan failed:', err)
    }
  }

  // ── Success screen ─────────────────────────────────────────────
  if (submitted) {
    return (
      <div className="max-w-md mx-auto mt-20 text-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-500/10
                        flex items-center justify-center mx-auto">
          <CheckCircle className="w-8 h-8 text-green-600 dark:text-green-400" />
        </div>
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">
          Loan Application Submitted!
        </h2>
        <p className="text-gray-500 dark:text-zinc-400 text-sm">
          The loan application has been submitted and is pending approval.
        </p>
        <div className="flex items-center justify-center gap-3 pt-2">
          <Button
            variant="outline"
            onClick={() => setSubmitted(false)}
            className="cursor-pointer"
          >
            New Application
          </Button>
          <Button
            onClick={() => navigate('/loans')}
            className="bg-orange-500 hover:bg-orange-600 text-white cursor-pointer"
          >
            View All Loans
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto space-y-5">

      {/* ── Page header ───────────────────────────────────────── */}
      <div className="flex items-center gap-3">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => navigate('/loans')}
          className="text-gray-500 hover:text-gray-900 dark:text-zinc-400
                     dark:hover:text-white cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            New Loan Application
          </h1>
          <p className="text-sm text-gray-500 dark:text-zinc-400 mt-0.5">
            Fill in the details to submit a new loan application
          </p>
        </div>
      </div>

      {/* ── Two column layout — form left, summary right ────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* ── Form ──────────────────────────────────────────────── */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="lg:col-span-2 space-y-6"
        >

          {/* ── Section 1: Client & Product ─────────────────────── */}
          <Card className="border-gray-100 dark:border-zinc-800 shadow-sm">
            <CardContent className="pt-6 space-y-5">
              <FormSection
                step={1}
                title="Client & Product"
                subtitle="Select the client and loan product"
              >

                {/* Client select */}
                <div className="space-y-1.5">
                  <Label className="text-gray-700 dark:text-gray-300 font-medium">
                    Client <span className="text-red-500">*</span>
                  </Label>
                  <select
                    className="w-full h-10 px-3 rounded-md border border-gray-200
                               dark:border-zinc-700 bg-white dark:bg-zinc-800
                               text-gray-900 dark:text-white text-sm
                               focus:outline-none focus:ring-2 focus:ring-orange-500
                               cursor-pointer"
                    onChange={(e) => {
                      const client = clients.pageItems.find(
                        (c: any) => c.id === +e.target.value
                      )
                      setValue('clientId',   +e.target.value)
                      setValue('clientName', client?.displayName || '')
                    }}
                    defaultValue=""
                  >
                    <option value="" disabled>Select a client...</option>
                    {clients.pageItems.map((client: any) => (
                      <option key={client.id} value={client.id}>
                        {client.displayName} — {client.accountNo}
                      </option>
                    ))}
                  </select>
                  {errors.clientId && (
                    <p className="text-red-500 text-xs">
                      {errors.clientId.message}
                    </p>
                  )}
                </div>

                {/* Loan product select */}
                <div className="space-y-1.5">
                  <Label className="text-gray-700 dark:text-gray-300 font-medium">
                    Loan Product <span className="text-red-500">*</span>
                  </Label>
                  <select
                    className="w-full h-10 px-3 rounded-md border border-gray-200
                               dark:border-zinc-700 bg-white dark:bg-zinc-800
                               text-gray-900 dark:text-white text-sm
                               focus:outline-none focus:ring-2 focus:ring-orange-500
                               cursor-pointer"
                    onChange={(e) => handleProductChange(+e.target.value)}
                    defaultValue=""
                  >
                    <option value="" disabled>Select a loan product...</option>
                    {loanProducts.map((product: any) => (
                      <option key={product.id} value={product.id}>
                        {product.name}
                      </option>
                    ))}
                  </select>
                  {errors.productId && (
                    <p className="text-red-500 text-xs">
                      {errors.productId.message}
                    </p>
                  )}
                </div>

              </FormSection>
            </CardContent>
          </Card>

          {/* ── Section 2: Loan Details ──────────────────────────── */}
          <Card className="border-gray-100 dark:border-zinc-800 shadow-sm">
            <CardContent className="pt-6 space-y-5">
              <FormSection
                step={2}
                title="Loan Details"
                subtitle="Set the amount, interest and repayment terms"
              >

                {/* Loan amount */}
                <div className="space-y-1.5">
                  <Label className="text-gray-700 dark:text-gray-300 font-medium">
                    Loan Amount (₦) <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    type="number"
                    placeholder="e.g. 500000"
                    className="h-10 border-gray-200 dark:border-zinc-700
                               dark:bg-zinc-800 dark:text-white
                               focus-visible:ring-orange-500"
                    {...register('principal', { valueAsNumber: true })}
                  />
                  {errors.principal && (
                    <p className="text-red-500 text-xs">
                      {errors.principal.message}
                    </p>
                  )}
                </div>

                {/* Interest rate + frequency — side by side */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label className="text-gray-700 dark:text-gray-300 font-medium">
                      Interest Rate (%) <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      type="number"
                      step="0.1"
                      placeholder="e.g. 3.5"
                      className="h-10 border-gray-200 dark:border-zinc-700
                                 dark:bg-zinc-800 dark:text-white
                                 focus-visible:ring-orange-500"
                      {...register('interestRatePerPeriod', { valueAsNumber: true })}
                    />
                    {errors.interestRatePerPeriod && (
                      <p className="text-red-500 text-xs">
                        {errors.interestRatePerPeriod.message}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <Label className="text-gray-700 dark:text-gray-300 font-medium">
                      Frequency
                    </Label>
                    <select
                      className="w-full h-10 px-3 rounded-md border border-gray-200
                                 dark:border-zinc-700 bg-white dark:bg-zinc-800
                                 text-gray-900 dark:text-white text-sm
                                 focus:outline-none focus:ring-2 focus:ring-orange-500"
                      {...register('repaymentFrequencyType', { valueAsNumber: true })}
                    >
                      <option value={0}>Daily</option>
                      <option value={1}>Weekly</option>
                      <option value={2}>Monthly</option>
                      <option value={3}>Yearly</option>
                    </select>
                  </div>
                </div>

                {/* Repayment period + every — side by side */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label className="text-gray-700 dark:text-gray-300 font-medium">
                      Number of Repayments <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      type="number"
                      placeholder="e.g. 12"
                      className="h-10 border-gray-200 dark:border-zinc-700
                                 dark:bg-zinc-800 dark:text-white
                                 focus-visible:ring-orange-500"
                      {...register('numberOfRepayments', { valueAsNumber: true })}
                    />
                    {errors.numberOfRepayments && (
                      <p className="text-red-500 text-xs">
                        {errors.numberOfRepayments.message}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <Label className="text-gray-700 dark:text-gray-300 font-medium">
                      Repay Every
                    </Label>
                    <Input
                      type="number"
                      placeholder="1"
                      className="h-10 border-gray-200 dark:border-zinc-700
                                 dark:bg-zinc-800 dark:text-white
                                 focus-visible:ring-orange-500"
                      {...register('repaymentEvery', { valueAsNumber: true })}
                    />
                  </div>
                </div>

              </FormSection>
            </CardContent>
          </Card>

          {/* ── Section 3: Schedule & Assignment ─────────────────── */}
          <Card className="border-gray-100 dark:border-zinc-800 shadow-sm">
            <CardContent className="pt-6 space-y-5">
              <FormSection
                step={3}
                title="Schedule & Assignment"
                subtitle="Set dates and assign a loan officer"
              >

                {/* Dates — side by side */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label className="text-gray-700 dark:text-gray-300 font-medium">
                      Submitted On <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      type="date"
                      className="h-10 border-gray-200 dark:border-zinc-700
                                 dark:bg-zinc-800 dark:text-white
                                 focus-visible:ring-orange-500"
                      {...register('submittedOnDate')}
                    />
                    {errors.submittedOnDate && (
                      <p className="text-red-500 text-xs">
                        {errors.submittedOnDate.message}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <Label className="text-gray-700 dark:text-gray-300 font-medium">
                      Expected Disbursement <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      type="date"
                      className="h-10 border-gray-200 dark:border-zinc-700
                                 dark:bg-zinc-800 dark:text-white
                                 focus-visible:ring-orange-500"
                      {...register('expectedDisbursementDate')}
                    />
                    {errors.expectedDisbursementDate && (
                      <p className="text-red-500 text-xs">
                        {errors.expectedDisbursementDate.message}
                      </p>
                    )}
                  </div>
                </div>

                {/* Loan officer */}
                <div className="space-y-1.5">
                  <Label className="text-gray-700 dark:text-gray-300 font-medium">
                    Loan Officer
                  </Label>
                  <select
                    className="w-full h-10 px-3 rounded-md border border-gray-200
                               dark:border-zinc-700 bg-white dark:bg-zinc-800
                               text-gray-900 dark:text-white text-sm
                               focus:outline-none focus:ring-2 focus:ring-orange-500
                               cursor-pointer"
                    {...register('loanOfficerId', { valueAsNumber: true })}
                    defaultValue=""
                  >
                    <option value="">No officer assigned</option>
                    {staffList.map((staff: any) => (
                      <option key={staff.id} value={staff.id}>
                        {staff.displayName}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Loan purpose */}
                <div className="space-y-1.5">
                  <Label className="text-gray-700 dark:text-gray-300 font-medium">
                    Loan Purpose
                  </Label>
                  <textarea
                    rows={3}
                    placeholder="Describe the purpose of this loan..."
                    className="w-full px-3 py-2.5 rounded-md border border-gray-200
                               dark:border-zinc-700 bg-white dark:bg-zinc-800
                               text-gray-900 dark:text-white text-sm resize-none
                               focus:outline-none focus:ring-2 focus:ring-orange-500
                               placeholder:text-gray-400 dark:placeholder:text-zinc-500"
                    {...register('loanPurpose')}
                  />
                </div>

              </FormSection>
            </CardContent>
          </Card>

          {/* ── Form actions ───────────────────────────────────── */}
          <div className="flex items-center justify-between pb-6">
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate('/loans')}
              className="cursor-pointer border-gray-200 dark:border-zinc-700"
            >
              Cancel
            </Button>

            <Button
              type="submit"
              disabled={isLoading}
              className="bg-orange-500 hover:bg-orange-600 text-white
                         font-semibold cursor-pointer px-8 gap-2
                         disabled:opacity-60"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Submitting...
                </>
              ) : (
                'Submit Application'
              )}
            </Button>
          </div>

        </form>

        {/* ── Summary card — right column ──────────────────────── */}
        <div className="hidden lg:block">
          <LoanSummaryCard values={watchedValues} />
        </div>

      </div>
    </div>
  )
}

export default CreateLoanPage