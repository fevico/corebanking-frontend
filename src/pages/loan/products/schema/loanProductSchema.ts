import { z } from 'zod'

export const loanProductSchema = z.object({
  name:      z.string().min(1, 'Product name is required'),
  shortName: z.string()
               .min(1, 'Short name is required')
               .max(4, 'Short name must be 4 characters or less'),
  description: z.string().optional(),

  // Currency
  currencyCode:       z.string().min(1, 'Currency is required'),
  digitsAfterDecimal: z.number().min(0).max(6),

  // Principal
  principal:    z.number().min(1, 'Default principal is required'),
  minPrincipal: z.number().min(1, 'Minimum principal is required'),
  maxPrincipal: z.number().min(1, 'Maximum principal is required'),

  // Repayments
  numberOfRepayments:    z.number().min(1, 'Number of repayments is required'),
  minNumberOfRepayments: z.number().min(1, 'Minimum repayments is required'),
  maxNumberOfRepayments: z.number().min(1, 'Maximum repayments is required'),
  repaymentEvery:        z.number().min(1, 'Required'),
  repaymentFrequencyType:z.number(),

  // Interest
  interestRatePerPeriod:     z.number().min(0, 'Interest rate is required'),
  minInterestRatePerPeriod:  z.number().min(0, 'Min interest rate is required'),
  maxInterestRatePerPeriod:  z.number().min(0, 'Max interest rate is required'),
  interestRateFrequencyType: z.number(),
  amortizationType:          z.number(),
  interestType:              z.number(),
  inArrearsTolerance:        z.number().min(0),
})

export type LoanProductFormValues = z.infer<typeof loanProductSchema>