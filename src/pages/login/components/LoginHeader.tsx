const LoginHeader = () => {
  return (
    <div className="flex flex-col items-center mb-8">
      {/* Logo / Brand */}
      <div className="flex items-center gap-2 mb-6">
        <div className="w-10 h-10 rounded-xl bg-orange-500 flex items-center justify-center">
          <span className="text-white font-black text-lg">W</span>
        </div>
        <span className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">
          WayaBank
        </span>
      </div>

      {/* Welcome text */}
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
        Welcome back
      </h1>
      <p className="text-sm text-gray-500 dark:text-gray-400 text-center">
        Sign in to your staff account to continue
      </p>
    </div>
  )
}

export default LoginHeader