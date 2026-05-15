'use client'

import { useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { useAuthStore } from '@etelios/shared'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Mail, CheckCircle, AlertCircle } from 'lucide-react'

export default function ForgotPasswordPage() {
  const searchParams = useSearchParams()
  const storeTenantId = useAuthStore(state => state.user?.tenantId ?? '')
  const urlTenantId = searchParams?.get('tenantId') ?? ''
  const tenantId = urlTenantId || storeTenantId

  const [step, setStep] = useState<1 | 2>(1)
  const [email, setEmail] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [info, setInfo] = useState('')

  const submitForgotPassword = async (): Promise<{ ok: boolean; message?: string }> => {
    const res = await fetch('/api/auth/forgot-password', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: email.trim().toLowerCase(), tenantId }),
    })
    const payload = await res.json().catch(() => null)
    return {
      ok: res.ok && payload?.success !== false,
      message: payload?.message,
    }
  }

  const handleSendResetLink = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!email.trim()) {
      setError('Please enter your email address')
      return
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError('Please enter a valid email address')
      return
    }

    setIsLoading(true)
    setError('')
    setInfo('')

    try {
      await submitForgotPassword()
      // Always advance to step 2 with a non-enumerating message — never reveal whether
      // the email exists, regardless of backend response.
      setStep(2)
    } catch {
      setStep(2)
    } finally {
      setIsLoading(false)
    }
  }

  const handleResendEmail = async () => {
    setIsLoading(true)
    setError('')
    setInfo('')
    try {
      await submitForgotPassword()
      setInfo('If an account with that email exists, the reset link has been sent again.')
    } catch {
      setInfo('If an account with that email exists, the reset link has been sent again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-slate-50 dark:from-slate-900 dark:via-blue-900 dark:to-teal-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Main Container */}
        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 rounded-2xl shadow-2xl overflow-hidden">

          {/* Header Section */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-8 text-center">
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
                <Mail className="w-8 h-8 text-white" />
              </div>
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">🔑 PASSWORD RESET</h1>
            <p className="text-blue-100 text-lg">SECURE PASSWORD RECOVERY</p>
          </div>

          <div className="p-8">
            {/* Step 1: Enter Email */}
            {step === 1 && (
              <div className="max-w-md mx-auto">
                <div className="bg-white/10 dark:bg-gray-700/20 backdrop-blur-sm border border-white/20 dark:border-gray-600/20 rounded-xl p-6 shadow-lg transform hover:scale-105 transition-all duration-300 hover:shadow-xl">
                  <h2 className="text-xl font-bold text-center text-gray-900 dark:text-white mb-6">STEP 1: ENTER EMAIL</h2>

                  <form onSubmit={handleSendResetLink} className="space-y-6">
                    <div className="text-center mb-6">
                      <p className="text-gray-600 dark:text-gray-300">Enter your email address to receive reset instructions:</p>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        Email Address:
                      </Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input
                          id="email"
                          type="email"
                          placeholder="Enter your email address"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="pl-10 h-12 text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                        />
                      </div>
                    </div>

                    {error && (
                      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                        <div className="flex items-center">
                          <AlertCircle className="h-4 w-4 text-red-500 mr-2" />
                          <p className="text-sm text-red-700">{error}</p>
                        </div>
                      </div>
                    )}

                    <Button
                      type="submit"
                      disabled={isLoading}
                      className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white text-base font-semibold shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                    >
                      {isLoading ? 'Sending...' : 'Send Reset Link'}
                    </Button>
                  </form>
                </div>
              </div>
            )}

            {/* Step 2: Check Email */}
            {step === 2 && (
              <div className="max-w-md mx-auto text-center">
                <div className="bg-white/10 dark:bg-gray-700/20 backdrop-blur-sm border border-white/20 dark:border-gray-600/20 rounded-xl p-6 shadow-lg">
                  <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">CHECK YOUR EMAIL</h2>
                  <p className="text-gray-600 dark:text-gray-300 mb-2">
                    If an account exists for <strong>{email}</strong>, a password reset link has been sent.
                  </p>
                  <p className="text-gray-600 dark:text-gray-300 mb-6">
                    Check your email and click the link to reset your password.
                  </p>
                  {info && (
                    <div className="bg-green-50 border border-green-200 rounded-lg p-3 mb-4 text-left">
                      <div className="flex items-center">
                        <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                        <p className="text-sm text-green-700">{info}</p>
                      </div>
                    </div>
                  )}
                  <Button
                    onClick={handleResendEmail}
                    disabled={isLoading}
                    variant="outline"
                    className="w-full"
                  >
                    {isLoading ? 'Sending...' : 'Resend Email'}
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
