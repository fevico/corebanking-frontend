import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { Plus, RefreshCw, Search } from 'lucide-react'

import { Button }        from '@/components/ui/button'
import { Input }         from '@/components/ui/input'
import { Card }          from '@/components/ui/card'


import LoanTable       from './components/LoanTable'
import LoanStatusBadge from './components/LoanStatusBadge'
import LoanStatusTabs from './components/LoanStatusTab'
import type { LoanStatusFilter } from '@/types/loan.type'
import { useGetLoansQuery } from '@/services/loansApi'

const LoansPage = () => {
  const navigate = useNavigate()
  const [activeTab,    setActiveTab]    = useState<LoanStatusFilter>('all')
  const [searchQuery,  setSearchQuery]  = useState('')

  // ── Fetch loans from mock server ────────────────────────────────
  const { data, isLoading, isError, refetch } = useGetLoansQuery(
    activeTab !== 'all' ? { status: activeTab } : {}
  )

  const allLoans = data?.pageItems || []

  // ── Filter by search query on the frontend ───────────────────────
  const filteredLoans = useMemo(() => {
    if (!searchQuery.trim()) return allLoans
    const q = searchQuery.toLowerCase()
    return allLoans.filter(
      (loan: any) =>
        loan.clientName.toLowerCase().includes(q) ||
        loan.accountNo.toLowerCase().includes(q)   ||
        loan.loanProductName.toLowerCase().includes(q)
    )
  }, [allLoans, searchQuery])

  // ── Count loans per status for tab badges ────────────────────────
  const counts = useMemo(() => {
    const all = data?.pageItems || []
    return {
      all:             all.length,
      pendingApproval: all.filter((l: any) => l.status.id === 100).length,
      approved:        all.filter((l: any) => l.status.id === 200).length,
      active:          all.filter((l: any) => l.status.id === 300).length,
      closed:          all.filter((l: any) => l.status.id === 600).length,
      writtenOff:      all.filter((l: any) => l.status.id === 601).length,
    }
  }, [data])

  return (
    <div className="space-y-5 max-w-7xl mx-auto">

      {/* ── Page header ─────────────────────────────────────────── */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Loan Management
          </h1>
          <p className="text-sm text-gray-500 dark:text-zinc-400 mt-0.5">
            {data?.totalFilteredRecords ?? 0} total loans
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* Refresh button */}
          <Button
            variant="outline"
            size="icon"
            onClick={() => refetch()}
            className="border-gray-200 dark:border-zinc-700 text-gray-500
                       hover:text-orange-500 cursor-pointer"
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
          </Button>

          {/* New loan button */}
          <Button
            onClick={() => navigate('/loans/create')}
            className="bg-orange-500 hover:bg-orange-600 text-white
                       font-medium cursor-pointer gap-2"
          >
            <Plus className="w-4 h-4" />
            New Loan
          </Button>
        </div>
      </div>

      {/* ── Filters row ─────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center
                      gap-3 justify-between">

        {/* Status tabs */}
        <LoanStatusTabs
          active={activeTab}
          onChange={(tab) => {
            setActiveTab(tab)
            setSearchQuery('') // clear search when switching tab
          }}
          counts={counts}
        />

        {/* Search */}
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2
                             w-4 h-4 text-gray-400" />
          <Input
            placeholder="Search by client or account..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 h-9 border-gray-200 dark:border-zinc-700
                       dark:bg-zinc-800 dark:text-white
                       focus-visible:ring-orange-500 text-sm"
          />
        </div>
      </div>

      {/* ── Table card ──────────────────────────────────────────── */}
      <Card className="border-gray-100 dark:border-zinc-800 shadow-sm p-0 overflow-hidden">

        {/* Loading state */}
        {isLoading && (
          <div className="flex items-center justify-center py-20">
            <div className="flex flex-col items-center gap-3">
              <RefreshCw className="w-8 h-8 text-orange-500 animate-spin" />
              <p className="text-sm text-gray-500 dark:text-zinc-400">
                Loading loans...
              </p>
            </div>
          </div>
        )}

        {/* Error state */}
        {isError && (
          <div className="flex flex-col items-center justify-center py-20 gap-3">
            <div className="w-14 h-14 rounded-full bg-red-50 dark:bg-red-500/10
                            flex items-center justify-center">
              <span className="text-2xl">⚠️</span>
            </div>
            <p className="text-gray-700 dark:text-zinc-300 font-medium">
              Failed to load loans
            </p>
            <p className="text-sm text-gray-400 dark:text-zinc-500">
              Make sure your mock server is running on port 8443
            </p>
            <Button
              variant="outline"
              onClick={() => refetch()}
              className="mt-2 border-gray-200 dark:border-zinc-700 cursor-pointer"
            >
              Try again
            </Button>
          </div>
        )}

        {/* Table */}
        {!isLoading && !isError && (
          <LoanTable loans={filteredLoans} />
        )}

      </Card>

    </div>
  )
}

export default LoansPage