export interface LoanStatus {
  id: number
  code: string
  value: string
  pendingApproval: boolean
  waitingForDisbursal: boolean
  active: boolean
  closed: boolean
  closedWrittenOff: boolean
}

export interface Loan {
  id: number
  accountNo: string
  clientId: number
  clientName: string
  clientOfficeId: number
  loanProductId: number
  loanProductName: string
  status: LoanStatus
  currency: { code: string; name: string; decimalPlaces: number }
  principal: number
  approvedPrincipal: number | null
  numberOfRepayments: number
  interestRatePerPeriod: number
  submittedOnDate: string
  approvedOnDate: string | null
  actualDisbursementDate: string | null
  totalOutstanding: number
  totalRepayment: number
  inArrears: boolean
  isNPA: boolean
  officeName: string
  staffName: string
}

export interface LoansResponse {
  totalFilteredRecords: number
  pageItems: Loan[]
}

export type LoanStatusFilter =
  | 'all'
  | 'pendingApproval'
  | 'approved'
  | 'active'
  | 'closed'
  | 'writtenOff'