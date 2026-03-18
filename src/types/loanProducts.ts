export interface LoanProduct {
  id:                       number
  name:                     string
  shortName:                string
  description:              string
  currency:                 { code: string; name: string; decimalPlaces: number }
  principal:                number
  minPrincipal:             number
  maxPrincipal:             number
  numberOfRepayments:       number
  minNumberOfRepayments:    number
  maxNumberOfRepayments:    number
  repaymentEvery:           number
  repaymentFrequencyType:   { id: number; value: string }
  interestRatePerPeriod:    number
  minInterestRatePerPeriod: number
  maxInterestRatePerPeriod: number
  interestRateFrequencyType:{ id: number; value: string }
  amortizationType:         { id: number; value: string }
  interestType:             { id: number; value: string }
  status:                   string
}

export interface LoanProductFormValues {
  name:                     string
  shortName:                string
  description:              string
  currencyCode:             string
  digitsAfterDecimal:       number
  principal:                number
  minPrincipal:             number
  maxPrincipal:             number
  numberOfRepayments:       number
  minNumberOfRepayments:    number
  maxNumberOfRepayments:    number
  repaymentEvery:           number
  repaymentFrequencyType:   number
  interestRatePerPeriod:    number
  minInterestRatePerPeriod: number
  maxInterestRatePerPeriod: number
  interestRateFrequencyType:number
  amortizationType:         number
  interestType:             number
  inArrearsTolerance:       number
}