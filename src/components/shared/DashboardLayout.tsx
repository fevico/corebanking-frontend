import { SidebarProvider } from '../ui/sidebar'
import AppNavbar  from './navbar/AppNavbar'
import { Outlet } from 'react-router-dom'
import AppSidebar from './sidebar/AppSidebar'

const DashboardLayout = () => {
  return (
    <SidebarProvider>
      <div className="flex h-screen w-full overflow-hidden
                      bg-gray-50 dark:bg-zinc-950">

        {/* Sidebar */}
        <AppSidebar />

        {/* Main content area */}
        <div className="flex flex-col flex-1 min-w-0 overflow-hidden">

          {/* Navbar */}
          <AppNavbar />

          {/* Page content — each route renders here */}
          <main className="flex-1 overflow-y-auto p-6">
            <Outlet />
          </main>

        </div>
      </div>
    </SidebarProvider>
  )
}

export default DashboardLayout