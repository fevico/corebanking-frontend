import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Users, CreditCard, TrendingUp,
  Clock, CheckCircle, AlertCircle,
} from 'lucide-react'  
import { useAppSelector } from '@/hooks/useAppDispatch'

// ── Stat card component ───────────────────────────────────────────────
const StatCard = ({
  title, value, subtitle, icon: Icon, color,
}: {
  title:    string
  value:    string
  subtitle: string
  icon:     React.ElementType
  color:    string
}) => (
  <Card className="border-gray-100 dark:border-zinc-800 shadow-sm">
    <CardContent className="p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500 dark:text-zinc-400">
            {title}
          </p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
            {value}
          </p>
          <p className="text-xs text-gray-400 dark:text-zinc-500 mt-1">
            {subtitle}
          </p>
        </div>
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${color}`}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
    </CardContent>
  </Card>
)

const DashboardPage = () => {
  const { user } = useAppSelector((state) => state.auth)

  const stats = [
    {
      title:    'Total Clients',
      value:    '5',
      subtitle: '4 active · 1 pending',
      icon:     Users,
      color:    'bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400',
    },
    {
      title:    'Active Loans',
      value:    '₦2,714,167',
      subtitle: '3 loans outstanding',
      icon:     CreditCard,
      color:    'bg-orange-50 dark:bg-orange-500/10 text-orange-600 dark:text-orange-400',
    },
    {
      title:    'Total Deposits',
      value:    '₦2,220,000',
      subtitle: '3 savings accounts',
      icon:     TrendingUp,
      color:    'bg-green-50 dark:bg-green-500/10 text-green-600 dark:text-green-400',
    },
    {
      title:    'Pending Approvals',
      value:    '2',
      subtitle: '1 loan · 1 account',
      icon:     Clock,
      color:    'bg-yellow-50 dark:bg-yellow-500/10 text-yellow-600 dark:text-yellow-400',
    },
  ]

  return (
    <div className="space-y-6 max-w-7xl mx-auto">

      {/* Page header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Good morning, {user?.username} 👋
        </h1>
        <p className="text-sm text-gray-500 dark:text-zinc-400 mt-1">
          Here is what is happening at {user?.officeName || 'WayaBank'} today.
        </p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </div>

      {/* Recent activity + quick actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

        {/* Recent activity */}
        <Card className="lg:col-span-2 border-gray-100 dark:border-zinc-800 shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-semibold text-gray-900
                                   dark:text-white">
              Recent Activity
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              { label: 'Amara Okafor — Loan repayment received',   time: '2 hours ago',  status: 'success' },
              { label: 'Fatima Bello — Loan application submitted', time: '5 hours ago',  status: 'pending' },
              { label: 'Emeka Eze — Loan approved',                time: 'Yesterday',    status: 'success' },
              { label: 'Tunde Fashola — Account pending KYC',      time: '2 days ago',   status: 'warning' },
            ].map((item) => (
              <div key={item.label}
                   className="flex items-center gap-3 py-2 border-b
                              border-gray-50 dark:border-zinc-800 last:border-0">
                {item.status === 'success' && (
                  <CheckCircle className="w-4 h-4 text-green-500 shrink-0" />
                )}
                {item.status === 'pending' && (
                  <Clock className="w-4 h-4 text-yellow-500 shrink-0" />
                )}
                {item.status === 'warning' && (
                  <AlertCircle className="w-4 h-4 text-orange-500 shrink-0" />
                )}
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-700 dark:text-zinc-300 truncate">
                    {item.label}
                  </p>
                </div>
                <span className="text-xs text-gray-400 dark:text-zinc-500 shrink-0">
                  {item.time}
                </span>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Quick actions */}
        <Card className="border-gray-100 dark:border-zinc-800 shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-semibold text-gray-900
                                   dark:text-white">
              Quick Actions
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {[
              { label: 'New Loan Application', color: 'bg-orange-500 hover:bg-orange-600 text-white' },
              { label: 'Post Deposit',          color: 'bg-green-500 hover:bg-green-600 text-white'  },
              { label: 'Create Client',         color: 'bg-blue-500 hover:bg-blue-600 text-white'    },
              { label: 'Journal Entry',         color: 'bg-purple-500 hover:bg-purple-600 text-white'},
              { label: 'Generate Report',       color: 'bg-gray-700 hover:bg-gray-800 text-white'    },
            ].map((action) => (
              <button
                key={action.label}
                className={`w-full px-4 py-2.5 rounded-lg text-sm font-medium
                            transition-colors cursor-pointer text-left
                            ${action.color}`}
              >
                {action.label}
              </button>
            ))}
          </CardContent>
        </Card>

      </div>
    </div>
  )
}

export default DashboardPage