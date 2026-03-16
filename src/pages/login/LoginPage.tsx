import LoginHeader from './components/LoginHeader'
import LoginForm from './components/LoginForm'
import LoginFooter from './components/LoginFooter'

const LoginPage = () => {
  return (
    <div className="min-h-screen w-full flex items-center justify-center 
                    bg-gray-50 dark:bg-zinc-950 px-4">

      {/* Subtle orange top bar */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-orange-500" />

      {/* Card */}
      <div className="w-full max-w-md bg-white dark:bg-zinc-900 rounded-2xl shadow-xl 
                      border border-gray-100 dark:border-zinc-800 px-8 py-10">
        <LoginHeader />
        <LoginForm />
        <LoginFooter />
      </div>

    </div>
  )
}

export default LoginPage