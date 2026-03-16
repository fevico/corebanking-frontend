import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useNavigate } from 'react-router-dom'
import { Eye, EyeOff, Loader2 } from 'lucide-react'

import { Input }    from '@/components/ui/input'
import { Button }   from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Label }    from '@/components/ui/label'

import { useLoginMutation }               from '@/services/authApi'
import { setCredentials }                 from '@/features/auth/authSlice'
import { useAppDispatch, useAppSelector } from '@/hooks/useAppDispatch'

// ── Zod schema ────────────────────────────────────────────────────────
const loginSchema = z.object({
  username:   z.string()
                .min(1, 'Username is required')
                .min(3, 'Username must be at least 3 characters'),
  password:   z.string()
                .min(1, 'Password is required')
                .min(4, 'Password must be at least 4 characters'),
  rememberMe: z.boolean().optional(),
})

type LoginFormValues = z.infer<typeof loginSchema>

const LoginForm = () => {
  const dispatch  = useAppDispatch()
  const navigate  = useNavigate()
  const { user }  = useAppSelector((state) => state.auth)
  const [showPassword, setShowPassword] = useState(false)

  // RTK Query mutation
  const [login, { isLoading, error }] = useLoginMutation()

  // Redirect if already logged in
  useEffect(() => {
    if (user) navigate('/dashboard')
  }, [user, navigate])

  // ── React Hook Form ──────────────────────────────────────────────
  // register     → connects input to RHF
  // handleSubmit → validates then calls onSubmit
  // formState    → contains errors object
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username:   '',
      password:   '',
      rememberMe: false,
    },
  })

  const rememberMe = watch('rememberMe')

  const onSubmit = async (values: LoginFormValues) => {
    try {
      const userData = await login({
        username: values.username,
        password: values.password,
      }).unwrap()

      dispatch(setCredentials(userData))

    } catch (err) {
      // error is handled by RTK Query — shows below the form
      console.error('Login failed:', err)
    }
  }

  // Extract readable error message from RTK Query error
  const errorMessage = error
    ? 'status' in error
      ? (error.data as any)?.defaultUserMessage || 'Invalid username or password'
      : 'Something went wrong. Please try again.'
    : null

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 w-full">

      {/* ── Username ───────────────────────────────────────────── */}
      <div className="space-y-1.5">
        <Label
          htmlFor="username"
          className="text-gray-700 dark:text-gray-300 font-medium"
        >
          Username
        </Label>
        <Input
          id="username"
          placeholder="Enter your username"
          autoComplete="username"
          className="h-11 border-gray-200 dark:border-zinc-700 dark:bg-zinc-800
                     dark:text-white focus-visible:ring-orange-500"
          {...register('username')}
        />
        {/* Zod error shows here automatically */}
        {errors.username && (
          <p className="text-red-500 text-xs">{errors.username.message}</p>
        )}
      </div>

      {/* ── Password ───────────────────────────────────────────── */}
      <div className="space-y-1.5">
        <Label
          htmlFor="password"
          className="text-gray-700 dark:text-gray-300 font-medium"
        >
          Password
        </Label>
        <div className="relative">
          <Input
            id="password"
            type={showPassword ? 'text' : 'password'}
            placeholder="Enter your password"
            autoComplete="current-password"
            className="h-11 pr-10 border-gray-200 dark:border-zinc-700 dark:bg-zinc-800
                       dark:text-white focus-visible:ring-orange-500"
            {...register('password')}
          />
          <button
            type="button"
            tabIndex={-1}
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400
                       hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
          >
            {showPassword
              ? <EyeOff className="h-4 w-4" />
              : <Eye    className="h-4 w-4" />
            }
          </button>
        </div>
        {errors.password && (
          <p className="text-red-500 text-xs">{errors.password.message}</p>
        )}
      </div>

      {/* ── Remember me ────────────────────────────────────────── */}
      <div className="flex items-center space-x-2">
        <Checkbox
          id="rememberMe"
          checked={rememberMe}
          onCheckedChange={(checked) =>
            setValue('rememberMe', checked as boolean)
          }
          className="data-[state=checked]:bg-orange-500
                     data-[state=checked]:border-orange-500"
        />
        <Label
          htmlFor="rememberMe"
          className="text-sm text-gray-600 dark:text-gray-400
                     font-normal cursor-pointer"
        >
          Remember me for 30 days
        </Label>
      </div>

      {/* ── API error from server ───────────────────────────────── */}
      {errorMessage && (
        <div className="rounded-lg bg-red-50 dark:bg-red-900/20 border
                        border-red-200 dark:border-red-800 px-4 py-3">
          <p className="text-red-600 dark:text-red-400 text-sm font-medium">
            {errorMessage}
          </p>
        </div>
      )}

      {/* ── Submit button ───────────────────────────────────────── */}
      <Button
        type="submit"
        disabled={isLoading}
        className="w-full h-11 bg-orange-500 hover:bg-orange-600
                   text-white font-semibold text-base cursor-pointer
                   disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {isLoading ? (
          <span className="flex items-center gap-2">
            <Loader2 className="h-4 w-4 animate-spin" />
            Signing in...
          </span>
        ) : (
          'Sign In'
        )}
      </Button>

    </form>
  )
}

export default LoginForm