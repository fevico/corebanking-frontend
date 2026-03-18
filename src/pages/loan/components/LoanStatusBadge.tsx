import type { LoanStatus } from "@/types/loan.type"

interface Props {
  status: LoanStatus
}

// Maps each loan status to a color style
const statusStyles: Record<number, string> = {
  100: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-500/10 dark:text-yellow-400',  // Pending Approval
  200: 'bg-blue-100   text-blue-700   dark:bg-blue-500/10   dark:text-blue-400',    // Approved
  300: 'bg-green-100  text-green-700  dark:bg-green-500/10  dark:text-green-400',   // Active
  400: 'bg-gray-100   text-gray-600   dark:bg-gray-500/10   dark:text-gray-400',    // Withdrawn
  500: 'bg-red-100    text-red-600    dark:bg-red-500/10    dark:text-red-400',     // Rejected
  600: 'bg-gray-100   text-gray-500   dark:bg-gray-500/10   dark:text-gray-400',   // Closed
  601: 'bg-red-100    text-red-700    dark:bg-red-500/10    dark:text-red-400',    // Written Off
}

const LoanStatusBadge = ({ status }: Props) => {
  const style = statusStyles[status.id] ||
    'bg-gray-100 text-gray-600 dark:bg-gray-500/10 dark:text-gray-400'

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full
                      text-xs font-medium ${style}`}>
      {status.value}
    </span>
  )
}

export default LoanStatusBadge