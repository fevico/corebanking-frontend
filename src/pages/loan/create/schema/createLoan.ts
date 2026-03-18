import { z } from 'zod'

export const createLoanSchema = z.object({
  // Step 1
  clientId:   z.number().min(1, 'Please select a client'),
  clientName: z.string().min(1, 'Please select a client'),
  productId:  z.number().min(1, 'Please select a loan product'),

  // Step 2
  principal: z.number()
    .min(1000,     'Minimum loan amount is ₦1,000')
    .max(50000000, 'Maximum loan amount is ₦50,000,000'),

  numberOfRepayments: z.number()
    .min(1,   'Minimum is 1 repayment')
    .max(360, 'Maximum is 360 repayments'),

  repaymentEvery:         z.number().min(1, 'Required'),
  repaymentFrequencyType: z.number(),
  interestRatePerPeriod:  z.number()
    .min(0.1, 'Minimum interest rate is 0.1%')
    .max(100,  'Maximum interest rate is 100%'),

  interestType:     z.number(),
  amortizationType: z.number(),

  // Step 3
  expectedDisbursementDate: z.string().min(1, 'Expected disbursement date is required'),
  submittedOnDate:          z.string().min(1, 'Submission date is required'),

  loanOfficerId: z.number().optional(),
  loanPurpose:   z.string().optional(),
  externalId:    z.string().optional(),
})

export type CreateLoanFormValues = z.infer<typeof createLoanSchema>