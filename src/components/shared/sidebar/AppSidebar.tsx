import { useNavigate, useLocation } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '@/hooks/useAppDispatch'
import { logout } from '@/features/auth/authSlice'
import {
  LayoutDashboard,
  BookOpen,
  ArrowLeftRight,
  CreditCard,
  Users,
  BarChart3,
  ShieldCheck,
  LogOut,
  ChevronDown,
  Building2,
} from 'lucide-react'
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
} from '@/components/ui/sidebar'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'

// ── Sidebar navigation config ────────────────────────────────────────
// Add new modules here as you build them
const navItems = [
  {
    label: 'Dashboard',
    icon: LayoutDashboard,
    route: '/dashboard',
    children: null,
  },
  {
    label: 'Accounting',
    icon: BookOpen,
    route: null,
    children: [
      { label: 'Chart of Accounts',  route: '/accounting/chart-of-accounts' },
      { label: 'Journal Entries',    route: '/accounting/journal-entries'   },
      { label: 'GL Posting',         route: '/accounting/gl-posting'        },
      { label: 'Accounting Rules',   route: '/accounting/rules'             },
    ],
  },
  {
    label: 'Posting',
    icon: ArrowLeftRight,
    route: null,
    children: [
      { label: 'Pending Approvals',  route: '/posting/approvals'   },
      { label: 'Deposit',            route: '/posting/deposit'     },
      { label: 'Withdrawal',         route: '/posting/withdrawal'  },
      { label: 'Transfer',           route: '/posting/transfer'    },
      { label: 'Manage Charges',     route: '/posting/charges'     },
    ],
  },
  {
    label: 'Loans',
    icon: CreditCard,
    route: null,
    children: [
      { label: 'All Loans',          route: '/loans'                   },
      { label: 'Loan Products',      route: '/loans/products'          },
      { label: 'Pending Approval',   route: '/loans/pending-approval'  },
      { label: 'Awaiting Disbursal', route: '/loans/awaiting-disbursal'},
      { label: 'Loan Calculator',    route: '/loans/calculator'        },
    ],
  },
  {
    label: 'Clients',
    icon: Users,
    route: null,
    children: [
      { label: 'All Clients',        route: '/clients'         },
      { label: 'Savings Accounts',   route: '/clients/savings' },
    ],
  },
  {
    label: 'Reports',
    icon: BarChart3,
    route: null,
    children: [
      { label: 'Balance Sheet',      route: '/reports/balance-sheet'   },
      { label: 'Profit & Loss',      route: '/reports/profit-loss'     },
      { label: 'Loan Summary',       route: '/reports/loan-summary'    },
      { label: 'Client Statement',   route: '/reports/client-statement'},
      { label: 'CBN Report',         route: '/reports/cbn'             },
      { label: 'NDIC Report',        route: '/reports/ndic'            },
    ],
  },
  {
    label: 'Admin',
    icon: ShieldCheck,
    route: null,
    children: [
      { label: 'Manage Users',       route: '/admin/users'       },
      { label: 'Roles',              route: '/admin/roles'       },
      { label: 'Permissions',        route: '/admin/permissions' },
      { label: 'IP Whitelist',       route: '/admin/ip-whitelist'},
    ],
  },
]

const AppSidebar = () => {
  const navigate  = useNavigate()
  const location  = useLocation()
  const dispatch  = useAppDispatch()
  const { user }  = useAppSelector((state) => state.auth)

  const handleLogout = () => {
    dispatch(logout())
    navigate('/login', { replace: true })
  }

  // Check if a route is currently active
  const isActive = (route: string) => location.pathname === route

  // Check if any child route is active (to keep parent open)
  const isParentActive = (children: { route: string }[]) =>
    children.some((c) => location.pathname.startsWith(c.route))

  return (
    <Sidebar className="w-64 h-screen flex flex-col border-r
                        bg-white dark:bg-zinc-900
                        border-gray-100 dark:border-zinc-800">
      <SidebarContent className="flex flex-col h-full">

        {/* ── Brand header ──────────────────────────────────── */}
        <div className="px-6 py-5 border-b border-gray-100 dark:border-zinc-800">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-orange-500 flex items-center
                            justify-center shrink-0">
              <Building2 className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="font-black text-gray-900 dark:text-white text-base
                            leading-tight tracking-tight">
                WayaBank
              </p>
              <p className="text-xs text-gray-400 dark:text-gray-500">
                Core Banking
              </p>
            </div>
          </div>
        </div>

        {/* ── User info ─────────────────────────────────────── */}
        <div className="px-6 py-4 border-b border-gray-100 dark:border-zinc-800">
          <div className="flex items-center gap-3">
            <Avatar className="w-9 h-9 shrink-0">
              <AvatarFallback className="bg-orange-100 text-orange-600 font-bold text-sm">
                {user?.username?.slice(0, 2).toUpperCase() || 'WB'}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">
                {user?.username || 'Staff User'}
              </p>
              <p className="text-xs text-gray-400 truncate">
                {user?.officeName || 'Head Office'}
              </p>
            </div>
          </div>
        </div>

        {/* ── Navigation ────────────────────────────────────── */}
        <div className="flex-1 overflow-y-auto px-3 py-3">
          <SidebarGroup>
            <SidebarGroupLabel className="text-xs font-semibold text-gray-400
                                          dark:text-zinc-500 uppercase tracking-wider
                                          px-3 mb-1">
              Navigation
            </SidebarGroupLabel>

            <SidebarMenu className="space-y-0.5">
              {navItems.map((item) => {

                // ── Single route item (no children) ───────────
                if (!item.children) {
                  return (
                    <SidebarMenuItem key={item.label}>
                      <SidebarMenuButton asChild>
                        <button
                          onClick={() => navigate(item.route!)}
                          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg
                                      text-sm font-medium transition-all duration-150 cursor-pointer
                                      ${isActive(item.route!)
                                        ? 'bg-orange-50 text-orange-600 dark:bg-orange-500/10 dark:text-orange-400'
                                        : 'text-gray-600 dark:text-zinc-400 hover:bg-gray-100 dark:hover:bg-zinc-800 hover:text-gray-900 dark:hover:text-white'
                                      }`}
                        >
                          <item.icon className="w-4 h-4 shrink-0" />
                          {item.label}
                        </button>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  )
                }

                // ── Collapsible item (has children) ───────────
                return (
                  <Collapsible
                    key={item.label}
                    defaultOpen={isParentActive(item.children)}
                  >
                    <SidebarMenuItem>
                      <CollapsibleTrigger asChild>
                        <button
                          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg
                                      text-sm font-medium transition-all duration-150 cursor-pointer
                                      group
                                      ${isParentActive(item.children)
                                        ? 'bg-orange-50 text-orange-600 dark:bg-orange-500/10 dark:text-orange-400'
                                        : 'text-gray-600 dark:text-zinc-400 hover:bg-gray-100 dark:hover:bg-zinc-800 hover:text-gray-900 dark:hover:text-white'
                                      }`}
                        >
                          <item.icon className="w-4 h-4 shrink-0" />
                          <span className="flex-1 text-left">{item.label}</span>
                          <ChevronDown className="w-3.5 h-3.5 shrink-0 transition-transform
                                                   duration-200 group-data-[state=open]:rotate-180" />
                        </button>
                      </CollapsibleTrigger>

                      <CollapsibleContent>
                        <SidebarMenuSub className="ml-4 mt-0.5 space-y-0.5
                                                    border-l-2 border-gray-100
                                                    dark:border-zinc-800 pl-3">
                          {item.children.map((child) => (
                            <SidebarMenuSubItem key={child.label}>
                              <SidebarMenuSubButton asChild>
                                <button
                                  onClick={() => navigate(child.route)}
                                  className={`w-full text-left px-2 py-2 rounded-md text-sm
                                              transition-all duration-150 cursor-pointer
                                              ${isActive(child.route)
                                                ? 'text-orange-600 dark:text-orange-400 font-medium bg-orange-50 dark:bg-orange-500/10'
                                                : 'text-gray-500 dark:text-zinc-500 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-zinc-800'
                                              }`}
                                >
                                  {child.label}
                                </button>
                              </SidebarMenuSubButton>
                            </SidebarMenuSubItem>
                          ))}
                        </SidebarMenuSub>
                      </CollapsibleContent>
                    </SidebarMenuItem>
                  </Collapsible>
                )
              })}
            </SidebarMenu>
          </SidebarGroup>
        </div>

        {/* ── Logout button at bottom ───────────────────────── */}
        <div className="px-3 py-4 border-t border-gray-100 dark:border-zinc-800">
          <Button
            variant="ghost"
            onClick={handleLogout}
            className="w-full justify-start gap-3 text-sm font-medium
                       text-gray-500 dark:text-zinc-400 hover:text-red-500
                       hover:bg-red-50 dark:hover:bg-red-500/10 cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </Button>
        </div>

      </SidebarContent>
    </Sidebar>
  )
}

export default AppSidebar