import type { LoanStatusFilter } from "@/types/loan.type";

interface Props {
  active: LoanStatusFilter
  onChange: (status: LoanStatusFilter) => void
  counts: Record<LoanStatusFilter, number>
}

const tabs: { label: string; value: LoanStatusFilter }[] = [
  { label: 'All',              value: 'all'            },
  { label: 'Pending Approval', value: 'pendingApproval'},
  { label: 'Approved',         value: 'approved'       },
  { label: 'Active',           value: 'active'         },
  { label: 'Closed',           value: 'closed'         },
]

const LoanStatusTabs = ({ active, onChange, counts }: Props) => {
  return (
    <div className="flex items-center gap-1 bg-gray-100 dark:bg-zinc-800
                    p-1 rounded-lg w-fit flex-wrap">
      {tabs.map((tab) => (
        <button
          key={tab.value}
          onClick={() => onChange(tab.value)}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm
                      font-medium transition-all duration-150 cursor-pointer
                      ${active === tab.value
                        ? 'bg-white dark:bg-zinc-900 text-gray-900 dark:text-white shadow-sm'
                        : 'text-gray-500 dark:text-zinc-400 hover:text-gray-700 dark:hover:text-zinc-200'
                      }`}
        >
          {tab.label}
          {/* Count badge */}
          {counts[tab.value] > 0 && (
            <span className={`text-xs px-1.5 py-0.5 rounded-full font-medium
                              ${active === tab.value
                                ? 'bg-orange-100 text-orange-600 dark:bg-orange-500/20 dark:text-orange-400'
                                : 'bg-gray-200 text-gray-500 dark:bg-zinc-700 dark:text-zinc-400'
                              }`}>
              {counts[tab.value]}
            </span>
          )}
        </button>
      ))}
    </div>
  )
}

export default LoanStatusTabs