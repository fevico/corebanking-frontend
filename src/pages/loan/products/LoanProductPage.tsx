import { useState }     from 'react'
import { Plus, RefreshCw, Search, Pencil, Eye } from 'lucide-react'

import { Button }  from '@/components/ui/button'
import { Input }   from '@/components/ui/input'
import { Card }    from '@/components/ui/card'
import {
  Table, TableBody, TableCell,
  TableHead, TableHeader, TableRow,
} from '@/components/ui/table'

import { useGetLoanProductsQuery } from '@/services/loansApi'
import type { LoanProduct } from '@/types/loanProducts'
import LoanProductDetailPanel from './components/LoanProductDetails'
import LoanProductPanel from './components/LoanProductPannel'

const formatNaira = (n: number) =>
  new Intl.NumberFormat('en-NG', {
    style: 'currency', currency: 'NGN', maximumFractionDigits: 0,
  }).format(n)

const LoanProductsPage = () => {
  const [search,       setSearch]       = useState('')
  const [detailOpen,   setDetailOpen]   = useState(false)
  const [formOpen,     setFormOpen]     = useState(false)
  const [selected,     setSelected]     = useState<LoanProduct | null>(null)

  const { data: products = [], isLoading, isError, refetch } =
    useGetLoanProductsQuery()

  // Filter products by search
  const filtered = products.filter((p: LoanProduct) =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.shortName.toLowerCase().includes(search.toLowerCase())
  )

  // Open detail panel
  const handleViewProduct = (product: LoanProduct) => {
    setSelected(product)
    setDetailOpen(true)
    setFormOpen(false)
  }

  // Open create panel
  const handleCreate = () => {
    setSelected(null)
    setFormOpen(true)
    setDetailOpen(false)
  }

  // Open edit panel — can be triggered from detail panel
  const handleEdit = (product?: LoanProduct) => {
    setSelected(product ?? selected)
    setFormOpen(true)
    setDetailOpen(false)
  }

  const handleCloseAll = () => {
    setFormOpen(false)
    setDetailOpen(false)
  }

  return (
    <div className="space-y-5 max-w-7xl mx-auto">

      {/* ── Page header ───────────────────────────────────────── */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Loan Products
          </h1>
          <p className="text-sm text-gray-500 dark:text-zinc-400 mt-0.5">
            {products.length} products configured
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="icon"
            onClick={() => refetch()}
            className="border-gray-200 dark:border-zinc-700
                       text-gray-500 hover:text-orange-500 cursor-pointer"
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
          </Button>

          <Button
            onClick={handleCreate}
            className="bg-orange-500 hover:bg-orange-600 text-white
                       font-medium cursor-pointer gap-2"
          >
            <Plus className="w-4 h-4" />
            New Product
          </Button>
        </div>
      </div>

      {/* ── Search ────────────────────────────────────────────── */}
      <div className="relative w-full sm:w-72">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2
                           w-4 h-4 text-gray-400" />
        <Input
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9 h-9 border-gray-200 dark:border-zinc-700
                     dark:bg-zinc-800 dark:text-white
                     focus-visible:ring-orange-500 text-sm"
        />
      </div>

      {/* ── Table ─────────────────────────────────────────────── */}
      <Card className="border-gray-100 dark:border-zinc-800 shadow-sm
                       p-0 overflow-hidden">

        {isLoading && (
          <div className="flex items-center justify-center py-20">
            <RefreshCw className="w-8 h-8 text-orange-500 animate-spin" />
          </div>
        )}

        {isError && (
          <div className="flex flex-col items-center justify-center py-20 gap-3">
            <p className="text-gray-700 dark:text-zinc-300 font-medium">
              Failed to load products
            </p>
            <Button
              variant="outline"
              onClick={() => refetch()}
              className="cursor-pointer"
            >
              Try again
            </Button>
          </div>
        )}

        {!isLoading && !isError && (
          <Table>
            <TableHeader>
              <TableRow className="bg-gray-50 dark:bg-zinc-800/50
                                   hover:bg-gray-50 dark:hover:bg-zinc-800/50">
                <TableHead className="font-semibold text-gray-600
                                       dark:text-zinc-400">
                  Product Name
                </TableHead>
                <TableHead className="font-semibold text-gray-600
                                       dark:text-zinc-400">
                  Short Name
                </TableHead>
                <TableHead className="font-semibold text-gray-600
                                       dark:text-zinc-400 text-right">
                  Default Principal
                </TableHead>
                <TableHead className="font-semibold text-gray-600
                                       dark:text-zinc-400 text-right">
                  Interest Rate
                </TableHead>
                <TableHead className="font-semibold text-gray-600
                                       dark:text-zinc-400">
                  Repayments
                </TableHead>
                <TableHead className="font-semibold text-gray-600
                                       dark:text-zinc-400">
                  Interest Type
                </TableHead>
                <TableHead className="w-24" />
              </TableRow>
            </TableHeader>

            <TableBody>
              {filtered.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-16">
                    <p className="text-gray-400 dark:text-zinc-500">
                      No products found
                    </p>
                  </TableCell>
                </TableRow>
              ) : (
                filtered.map((product: LoanProduct) => (
                  <TableRow
                    key={product.id}
                    className="border-gray-50 dark:border-zinc-800
                               hover:bg-orange-50/30 dark:hover:bg-orange-500/5
                               cursor-pointer transition-colors"
                    onClick={() => handleViewProduct(product)}
                  >
                    <TableCell>
                      <p className="font-medium text-gray-900 dark:text-white text-sm">
                        {product.name}
                      </p>
                      {product.description && (
                        <p className="text-xs text-gray-400 dark:text-zinc-500
                                      truncate max-w-48 mt-0.5">
                          {product.description}
                        </p>
                      )}
                    </TableCell>

                    <TableCell>
                      <span className="inline-flex items-center px-2 py-0.5
                                       rounded bg-orange-100 dark:bg-orange-500/10
                                       text-orange-700 dark:text-orange-400
                                       text-xs font-mono font-bold">
                        {product.shortName}
                      </span>
                    </TableCell>

                    <TableCell className="text-right text-sm font-medium
                                          text-gray-900 dark:text-white">
                      {formatNaira(product.principal)}
                    </TableCell>

                    <TableCell className="text-right">
                      <span className="text-sm font-medium
                                        text-gray-900 dark:text-white">
                        {product.interestRatePerPeriod}%
                      </span>
                      <span className="text-xs text-gray-400
                                        dark:text-zinc-500 block">
                        {product.interestRateFrequencyType.value}
                      </span>
                    </TableCell>

                    <TableCell className="text-sm text-gray-600
                                          dark:text-zinc-400">
                      {product.numberOfRepayments}{' '}
                      {product.repaymentFrequencyType.value}
                    </TableCell>

                    <TableCell>
                      <span className="text-sm text-gray-600 dark:text-zinc-400">
                        {product.interestType.value}
                      </span>
                    </TableCell>

                    <TableCell>
                      <div className="flex items-center gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-gray-400 hover:text-orange-500
                                     cursor-pointer"
                          onClick={(e) => {
                            e.stopPropagation()
                            handleViewProduct(product)
                          }}
                        >
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-gray-400 hover:text-blue-500
                                     cursor-pointer"
                          onClick={(e) => {
                            e.stopPropagation()
                            handleEdit(product)
                          }}
                        >
                          <Pencil className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        )}
      </Card>

      {/* ── Panels ────────────────────────────────────────────── */}
      <LoanProductDetailPanel
        open={detailOpen}
        product={selected}
        onClose={handleCloseAll}
        onEdit={() => handleEdit()}
      />

      <LoanProductPanel
        open={formOpen}
        onClose={handleCloseAll}
        product={selected}
      />

    </div>
  )
}

export default LoanProductsPage