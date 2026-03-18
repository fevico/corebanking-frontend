import { useNavigate } from 'react-router-dom'
import LoanStatusBadge from './LoanStatusBadge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Eye } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { Loan } from '@/types/loan.type'

interface Props {
  loans: Loan[]
}

// Format numbers as Nigerian Naira
const formatNaira = (amount: number) =>
  new Intl.NumberFormat('en-NG', {
    style:    'currency',
    currency: 'NGN',
    maximumFractionDigits: 0,
  }).format(amount)

const LoanTable = ({ loans }: Props) => {
  const navigate = useNavigate()

  if (loans.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16
                      text-center">
        <div className="w-16 h-16 rounded-full bg-gray-100 dark:bg-zinc-800
                        flex items-center justify-center mb-4">
          <span className="text-2xl">📋</span>
        </div>
        <p className="text-gray-500 dark:text-zinc-400 font-medium">
          No loans found
        </p>
        <p className="text-sm text-gray-400 dark:text-zinc-500 mt-1">
          Try adjusting your search or filter
        </p>
      </div>
    )
  }

  return (
    <div className="rounded-lg border border-gray-100 dark:border-zinc-800
                    overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="bg-gray-50 dark:bg-zinc-800/50
                               hover:bg-gray-50 dark:hover:bg-zinc-800/50">
            <TableHead className="font-semibold text-gray-600 dark:text-zinc-400 w-32">
              Account No.
            </TableHead>
            <TableHead className="font-semibold text-gray-600 dark:text-zinc-400">
              Client Name
            </TableHead>
            <TableHead className="font-semibold text-gray-600 dark:text-zinc-400">
              Product
            </TableHead>
            <TableHead className="font-semibold text-gray-600 dark:text-zinc-400 text-right">
              Principal
            </TableHead>
            <TableHead className="font-semibold text-gray-600 dark:text-zinc-400 text-right">
              Outstanding
            </TableHead>
            <TableHead className="font-semibold text-gray-600 dark:text-zinc-400">
              Status
            </TableHead>
            <TableHead className="font-semibold text-gray-600 dark:text-zinc-400">
              Officer
            </TableHead>
            <TableHead className="w-16" />
          </TableRow>
        </TableHeader>

        <TableBody>
          {loans.map((loan) => (
            <TableRow
              key={loan.id}
              className="border-gray-50 dark:border-zinc-800 cursor-pointer
                         hover:bg-orange-50/30 dark:hover:bg-orange-500/5
                         transition-colors"
              onClick={() => navigate(`/loans/${loan.id}`)}
            >
              <TableCell className="font-mono text-xs text-gray-500
                                     dark:text-zinc-400">
                {loan.accountNo}
              </TableCell>

              <TableCell>
                <div>
                  <p className="font-medium text-gray-900 dark:text-white text-sm">
                    {loan.clientName}
                  </p>
                  <p className="text-xs text-gray-400 dark:text-zinc-500">
                    {loan.officeName}
                  </p>
                </div>
              </TableCell>

              <TableCell className="text-sm text-gray-600 dark:text-zinc-400">
                {loan.loanProductName}
              </TableCell>

              <TableCell className="text-right">
                <span className="text-sm font-medium text-gray-900 dark:text-white">
                  {formatNaira(loan.principal)}
                </span>
              </TableCell>

              <TableCell className="text-right">
                <span className={`text-sm font-medium
                  ${loan.inArrears
                    ? 'text-red-600 dark:text-red-400'
                    : 'text-gray-900 dark:text-white'
                  }`}>
                  {formatNaira(loan.totalOutstanding)}
                </span>
                {loan.inArrears && (
                  <span className="block text-xs text-red-500">In Arrears</span>
                )}
              </TableCell>

              <TableCell>
                <LoanStatusBadge status={loan.status} />
              </TableCell>

              <TableCell className="text-sm text-gray-500 dark:text-zinc-400">
                {loan.staffName}
              </TableCell>

              <TableCell>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-gray-400 hover:text-orange-500
                             dark:text-zinc-500 dark:hover:text-orange-400"
                  onClick={(e) => {
                    e.stopPropagation() // prevent row click
                    navigate(`/loans/${loan.id}`)
                  }}
                >
                  <Eye className="w-4 h-4" />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

export default LoanTable