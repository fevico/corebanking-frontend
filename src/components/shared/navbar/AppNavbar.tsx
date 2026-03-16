import { Bell, Menu, Sun, Moon, Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { SidebarTrigger } from '@/components/ui/sidebar'
import { useAppSelector } from '@/hooks/useAppDispatch'
import { useState, useEffect } from 'react'

const AppNavbar = () => {
  const { user } = useAppSelector((state) => state.auth)

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    return (localStorage.getItem('wayabankTheme') as 'light' | 'dark') || 'light'
  })

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    localStorage.setItem('wayabankTheme', theme)
  }, [theme])

  return (
    <header className="h-14 border-b border-gray-100 dark:border-zinc-800
                       bg-white dark:bg-zinc-900 flex items-center
                       justify-between px-4 shrink-0">

      {/* Left — sidebar toggle + search */}
      <div className="flex items-center gap-3">
        <SidebarTrigger asChild>
          <Button variant="ghost" size="icon"
                  className="text-gray-500 hover:text-gray-900
                             dark:text-zinc-400 dark:hover:text-white">
            <Menu className="w-5 h-5" />
          </Button>
        </SidebarTrigger>

        <div className="relative hidden sm:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2
                             w-4 h-4 text-gray-400" />
          <Input
            placeholder="Search..."
            className="pl-9 h-9 w-64 bg-gray-50 dark:bg-zinc-800
                       border-gray-200 dark:border-zinc-700 text-sm
                       focus-visible:ring-orange-500"
          />
        </div>
      </div>

      {/* Right — theme toggle + notifications + user */}
      <div className="flex items-center gap-2">

        {/* Theme toggle */}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
          className="text-gray-500 hover:text-gray-900
                     dark:text-zinc-400 dark:hover:text-white"
        >
          {theme === 'light'
            ? <Moon className="w-4 h-4" />
            : <Sun  className="w-4 h-4" />
          }
        </Button>

        {/* Notifications */}
        <Button
          variant="ghost"
          size="icon"
          className="relative text-gray-500 hover:text-gray-900
                     dark:text-zinc-400 dark:hover:text-white"
        >
          <Bell className="w-4 h-4" />
          {/* Notification dot */}
          <span className="absolute top-2 right-2 w-2 h-2 bg-orange-500
                           rounded-full" />
        </Button>

        {/* User badge */}
        <div className="flex items-center gap-2 pl-2 border-l
                        border-gray-100 dark:border-zinc-800">
          <div className="w-8 h-8 rounded-full bg-orange-100 dark:bg-orange-500/20
                          flex items-center justify-center">
            <span className="text-xs font-bold text-orange-600 dark:text-orange-400">
              {user?.username?.slice(0, 2).toUpperCase() || 'WB'}
            </span>
          </div>
          <span className="text-sm font-medium text-gray-700 dark:text-white
                           hidden sm:block">
            {user?.username || 'Staff'}
          </span>
        </div>

      </div>
    </header>
  )
}

export default AppNavbar