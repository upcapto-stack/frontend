'use client'

import { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@etelios/shared'
import { fetchWithBrowserAuth } from '@etelios/shared/lib/fetch-with-browser-auth'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Shield,
  Smartphone,
  Mail,
  Key,
  Clock,
  AlertTriangle,
  CheckCircle,
  ArrowLeft,
  Phone,
  Check,
  Code} from 'lucide-react'

export default function TwoFactorAuthPage() {
  const router = useRouter()
  const user = useAuthStore(state => state.user)
  const [code, setCode] = useState(['', '', '', '', '', ''])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [timeLeft, setTimeLeft] = useState(300) // 5 minutes
  const [deliveryTarget, setDeliveryTarget] = useState(user?.email ?? '')

  // Auth store may be empty on direct nav to /auth/2fa — fetch profile as fallback
  // so userId/tenantId are available regardless of store hydration state.
  const [userProfile, setUserProfile] = useState<{
    userId: string
    tenantId: string
    email: string
  } | null>(null)

  useEffect(() => {
    fetch('/api/auth/profile', { credentials: 'include' })
      .then(r => (r.ok ? r.json() : null))
      .then(data => {
        if (!data) return
        const u = data.data ?? data.user ?? data
        if (!u || typeof u !== 'object') return
        setUserProfile({
          userId: String(u._id ?? u.id ?? ''),
          tenantId: String(u.tenant_id ?? u.tenantId ?? ''),
          email: String(u.email ?? ''),
        })
        if (!deliveryTarget && u.email) setDeliveryTarget(String(u.email))
      })
      .catch(() => {
        /* non-critical: keep falling back to auth-store values */
      })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Resolved identifiers: auth-store first, then profile fetch fallback
  const resolvedUserId = user?.id ?? userProfile?.userId ?? ''
  const resolvedTenantId = user?.tenantId ?? userProfile?.tenantId ?? ''

  // Timer countdown
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer)
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const handleCodeChange = (index: number, value: string) => {
    if (value.length > 1) return
    
    setCode(prev => {
      const newCode = [...prev]
      newCode[index] = value
      return newCode
    })

    // Clear messages when user starts typing
    if (error) setError('')
    if (success) setSuccess('')

    // Auto-focus next input
    if (value && index < 5) {
      const nextInput = document.getElementById(`code-${index + 1}`)
      nextInput?.focus()
    }
  }

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !code[index] && index > 0) {
      const prevInput = document.getElementById(`code-${index - 1}`)
      prevInput?.focus()
    }
  }

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (code.some(digit => !digit)) {
      setError('Please enter the complete 6-digit code')
      return
    }

    if (!resolvedUserId || !resolvedTenantId) {
      setError('Session expired. Please log in again.')
      return
    }

    setIsLoading(true)
    setError('')

    try {
      const res = await fetchWithBrowserAuth('/api/auth/verify-2fa', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          code: code.join(''),
          userId: resolvedUserId,
          tenantId: resolvedTenantId,
        }),
      })

      const payload = await res.json().catch(() => null)

      if (res.ok && payload?.success) {
        router.push('/dashboard')
      } else {
        setError(payload?.message || 'Invalid OTP. Please try again.')
      }
    } catch (err) {
      setError('Something went wrong. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  // Auto-submit when all 6 digits are entered. Ref-dedupe prevents re-submitting
  // the same code (e.g. after a failed attempt the same string would otherwise re-fire).
  const lastAutoSubmittedRef = useRef('')
  useEffect(() => {
    const joined = code.join('')
    if (joined.length < 6) {
      lastAutoSubmittedRef.current = ''
      return
    }
    if (joined.length === 6 && !isLoading && lastAutoSubmittedRef.current !== joined) {
      lastAutoSubmittedRef.current = joined
      void handleVerify({ preventDefault: () => {} } as React.FormEvent)
    }
  }, [code, isLoading])

  const handleResend = async () => {
    if (!resolvedUserId || !resolvedTenantId) {
      setError('Session expired. Please log in again.')
      return
    }

    setIsLoading(true)
    setError('')
    setSuccess('')

    try {
      const res = await fetchWithBrowserAuth('/api/auth/resend-2fa', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: resolvedUserId, tenantId: resolvedTenantId }),
      })
      const payload = await res.json().catch(() => null)

      if (res.ok && payload?.success) {
        setTimeLeft(300)
        setSuccess(payload?.message || 'Code resent.')
      } else {
        setError(payload?.message || 'Failed to resend code.')
      }
    } catch {
      setError('Failed to resend code.')
    } finally {
      setIsLoading(false)
    }
  }

  const METHOD_MAP: Record<string, { channel: string; successMsg: string }> = {
    'Call Me': { channel: 'voice', successMsg: '📞 Call initiated. You will receive a call with your verification code.' },
    'Email Code': { channel: 'email', successMsg: '📧 Email sent. Check your inbox for the verification code.' },
    'Authenticator App': { channel: 'totp', successMsg: '🔐 Open your authenticator app and enter the 6-digit code.' },
    'Backup Code': { channel: 'backup', successMsg: '🔑 Enter one of your backup codes.' },
  }

  const handleAlternativeMethod = async (method: string) => {
    const mapped = METHOD_MAP[method]
    if (!mapped) return

    if (!resolvedUserId || !resolvedTenantId) {
      setError('Session expired. Please log in again.')
      return
    }

    setIsLoading(true)
    setError('')
    setSuccess('')

    try {
      const res = await fetchWithBrowserAuth('/api/auth/2fa/method', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: resolvedUserId,
          tenantId: resolvedTenantId,
          channel: mapped.channel,
        }),
      })
      const payload = await res.json().catch(() => null)

      if (res.ok && payload?.success) {
        if (payload?.deliveryTarget) setDeliveryTarget(payload.deliveryTarget)
        if (mapped.channel === 'voice' || mapped.channel === 'email') setTimeLeft(300)
        setSuccess(payload?.message || mapped.successMsg)
      } else {
        setError(payload?.message || 'Failed to initiate alternative method.')
      }
    } catch {
      setError('Failed to initiate alternative method.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 via-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {/* Main Container */}
        <div className="bg-white border border-gray-200 rounded-2xl shadow-2xl overflow-hidden">
          
          {/* Header Section */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-8 text-center relative">
            {/* Back Button */}
            <div className="absolute top-4 left-4">
              <Button
                onClick={() => router.push('/auth/login')}
                variant="outline"
                className="bg-white/20 border-white/30 text-white hover:bg-white/30 hover:border-white/50"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Login
              </Button>
            </div>
            
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                <Shield className="h-10 w-10 text-white" />
              </div>
            </div>
            <h1 className="text-4xl font-bold text-white mb-2">🔐 TWO-FACTOR AUTHENTICATION</h1>
            <p className="text-blue-100 text-lg">SECURE VERIFICATION REQUIRED</p>
          </div>

          <div className="p-8">
            {/* Verification Form */}
            <div className="max-w-md mx-auto">
              <div className="bg-white border border-gray-200 rounded-xl p-8 shadow-lg">
                <h2 className="text-2xl font-bold text-center text-gray-900 mb-6">VERIFICATION CODE</h2>
                
                <form onSubmit={handleVerify} className="space-y-6">
                  {/* Phone Number Display */}
                  <div className="text-center">
                    <p className="text-gray-600 mb-2">Enter the 6-digit code sent to:</p>
                    <div className="flex items-center justify-center space-x-2 text-lg font-semibold text-gray-800">
                      <Smartphone className="h-5 w-5" />
                      <span>{deliveryTarget || 'your registered contact'}</span>
                    </div>
                  </div>

                  {/* Code Input Fields */}
                  <div className="space-y-4">
                    <Label className="text-sm font-medium text-gray-700 text-center block">
                      Verification Code:
                    </Label>
                    <div className="flex justify-center space-x-3">
                      {code.map((digit, index) => (
                        <Input
                          key={index}
                          id={`code-${index}`}
                          type="text"
                          maxLength={1}
                          value={digit}
                          onChange={(e) => handleCodeChange(index, e.target.value)}
                          onKeyDown={(e) => handleKeyDown(index, e)}
                          className="w-12 h-12 text-center text-xl font-bold border-2 border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                        />
                      ))}
                    </div>
                    {error && (
                      <p className="text-sm text-red-600 text-center flex items-center justify-center">
                        <AlertTriangle className="h-4 w-4 mr-1" />
                        {error}
                      </p>
                    )}
                    {success && (
                      <p className="text-sm text-green-600 text-center flex items-center justify-center">
                        <CheckCircle className="h-4 w-4 mr-1" />
                        {success}
                      </p>
                    )}
                  </div>

                  {/* Verify Button */}
                  <Button
                    type="submit"
                    disabled={isLoading}
                    className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white text-base font-semibold shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                  >
                    {isLoading ? 'Verifying...' : 'Verify Code'}
                  </Button>

                  {/* Resend Code */}
                  <div className="text-center pt-4 border-t border-gray-200">
                    <p className="text-sm text-gray-600 mb-2">
                      Code expires in: <span className="font-semibold text-blue-600">{formatTime(timeLeft)}</span>
                    </p>
                    <Button
                      type="button"
                      onClick={handleResend}
                      disabled={isLoading || timeLeft > 0}
                      variant="outline"
                      className="w-full"
                    >
                      Resend Code {timeLeft > 0 && `(${formatTime(timeLeft)})`}
                    </Button>
                  </div>
                </form>
              </div>
            </div>

            {/* Alternative Methods */}
            <div className="mt-6 space-y-3">
              <p className="text-sm text-gray-600 text-center font-medium">Alternative Verification Methods:</p>
              <div className="grid grid-cols-2 gap-2">
                <Button
                  type="button"
                  onClick={() => handleAlternativeMethod('Call Me')}
                  disabled={isLoading}
                  variant="outline"
                  className="text-sm"
                >
                  <Phone className="h-4 w-4 mr-1" />
                  Call Me
                </Button>
                <Button
                  type="button"
                  onClick={() => handleAlternativeMethod('Email Code')}
                  disabled={isLoading}
                  variant="outline"
                  className="text-sm"
                >
                  <Mail className="h-4 w-4 mr-1" />
                  Email Code
                </Button>
                <Button
                  type="button"
                  onClick={() => handleAlternativeMethod('Authenticator App')}
                  disabled={isLoading}
                  variant="outline"
                  className="text-sm"
                >
                  <Key className="h-4 w-4 mr-1" />
                  Auth App
                </Button>
                <Button
                  type="button"
                  onClick={() => handleAlternativeMethod('Backup Code')}
                  disabled={isLoading}
                  variant="outline"
                  className="text-sm"
                >
                  <Code className="h-4 w-4 mr-1" />
                  Backup Code
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}