'use client'

import { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import dynamic from 'next/dynamic'

const AppLayout = dynamic(
  () => import('@/components/AppLayout').then(m => m.default).catch(() => () => <div />),
  { ssr: false, loading: () => <div className="min-h-screen bg-gray-50 dark:bg-gray-900" /> }
)
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Progress } from '@/components/ui/progress'
import { DatePicker } from '@etelios/shared/components/ui'
import { readUserDataJson } from '@etelios/shared/lib/auth/tokenManager'
import { ArrowLeft, ArrowRight, Save, User, MapPin, Phone, Mail, Calendar, Info } from 'lucide-react'
import Link from 'next/link'
import { getAuthHeaders } from '@/lib/api-auth'

export default function OnboardingStep1Page() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    employee_id: '',
    code: '',
    name: '',
    father_name: '',
    date_of_birth: '',
    gender: '',
    email: '',
    phone: '',
    aadhar_number: '',
    current_address: {
      address_line_1: '',
      address_line_2: '',
      city: '',
      state: '',
      pincode: '',
      country: 'India'
    },
    emergency_contact: {
      name: '',
      relationship: '',
      phone: ''
    }
  })
  const [employeeIdMode, setEmployeeIdMode] = useState<'auto' | 'manual'>('auto')
  const [codeMode, setCodeMode] = useState<'auto' | 'manual'>('auto')
  const [isSaving, setIsSaving] = useState(false)
  const [errors, setErrors] = useState<{ [key: string]: string }>({})
  const [stepError, setStepError] = useState('')

  // State for city dropdown
  const [citySearch, setCitySearch] = useState('')
  const [showCityDropdown, setShowCityDropdown] = useState(false)
  const [filteredCities, setFilteredCities] = useState<string[]>([])

  // State for pincode auto-fetch
  const [isFetchingPincode, setIsFetchingPincode] = useState(false)
  const [pincodeError, setPincodeError] = useState<string | null>(null)
  const fetchingPincodeRef = useRef(false)

  // State for tenant company name
  const [companyName, setCompanyName] = useState<string>('ETELIOS')
  const [isLoadingCompany, setIsLoadingCompany] = useState(true)

  // Sync citySearch with formData.city when formData changes externally
  useEffect(() => {
    if (formData.current_address.city && formData.current_address.city !== citySearch) {
      setCitySearch(formData.current_address.city)
    }
  }, [formData.current_address.city])

  // Update filtered cities when state or search changes
  useEffect(() => {
    if (formData.current_address.state && citiesByState[formData.current_address.state]) {
      const cities = citiesByState[formData.current_address.state]
      if (citySearch.trim()) {
        const filtered = cities.filter(city => 
          city.toLowerCase().includes(citySearch.toLowerCase())
        )
        setFilteredCities(filtered)
      } else {
        setFilteredCities(cities)
      }
    } else {
      setFilteredCities([])
    }
  }, [formData.current_address.state, citySearch])

  // Auto-fetch pincode when city and state are both filled
  useEffect(() => {
    // Skip if already fetching or pincode already exists
    if (fetchingPincodeRef.current || formData.current_address.pincode) {
      return
    }
    
    // Only fetch if city and state are filled
    if (!formData.current_address.city || !formData.current_address.state) {
      return
    }
    
    const fetchPincode = async () => {
      fetchingPincodeRef.current = true
      setIsFetchingPincode(true)
      setPincodeError(null)
      
      try {
        // Use India Post API or similar free API
        // Format: city, state, India
        const city = formData.current_address.city.trim()
        const state = formData.current_address.state.trim()
        
        // Try multiple API endpoints
        const apiEndpoints = [
          `https://api.postalpincode.in/postoffice/${encodeURIComponent(city)}`,
          `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(`${city}, ${state}, India`)}&limit=1`
        ]
        
        let pincodeFound = false
        
        // Try first API (India Post API)
        try {
          const response = await fetch(apiEndpoints[0], {
            method: 'GET',
            headers: {
              'Accept': 'application/json'
            },
            signal: AbortSignal.timeout(5000)
          })
          
          if (response.ok) {
            const data = await response.json()
            if (data && data[0] && data[0].Status === 'Success' && data[0].PostOffice && data[0].PostOffice.length > 0) {
              // WARNING: This picks the FIRST pincode which may be incorrect for large cities
              // Cities like Mumbai, Delhi, Bangalore have 100+ pincodes
              // TODO: Show multiple options to user or let them enter manually
              // Current behavior: Picks first post office's pincode (may be wrong!)
              const pincode = data[0].PostOffice[0].Pincode
              if (pincode && /^\d{6}$/.test(pincode)) {
                handleInputChange('current_address.pincode', pincode)
                pincodeFound = true
              }
            }
          }
        } catch (e) {
          console.warn('India Post API failed, trying alternative:', e)
        }
        
        // If first API failed, try OpenStreetMap Nominatim API
        if (!pincodeFound) {
          try {
            const response = await fetch(apiEndpoints[1], {
              method: 'GET',
              headers: {
                'Accept': 'application/json',
                'User-Agent': 'EteliosHRMS/1.0'
              },
              signal: AbortSignal.timeout(5000)
            })
            
            if (response.ok) {
              const data = await response.json()
              if (data && data.length > 0 && data[0].address) {
                // Look for postal_code in address
                const postalCode = data[0].address.postcode || data[0].address.postal_code
                if (postalCode && /^\d{6}$/.test(postalCode)) {
                  handleInputChange('current_address.pincode', postalCode)
                  pincodeFound = true
                }
              }
            }
          } catch (e) {
            console.warn('OpenStreetMap API failed:', e)
          }
        }
        
        if (!pincodeFound) {
          setPincodeError('Pincode not found automatically. Please enter manually for accuracy.')
        } else {
          // Show info message that auto-filled pincode should be verified
          setPincodeError('⚠️ Please verify pincode - auto-filled value may not be accurate for your area')
        }
      } catch (error) {
        console.error('Error fetching pincode:', error)
        setPincodeError('Failed to fetch pincode. Please enter manually.')
      } finally {
        fetchingPincodeRef.current = false
        setIsFetchingPincode(false)
      }
    }
    
    // Debounce the API call
    const timeoutId = setTimeout(() => {
      fetchPincode()
    }, 1000) // Wait 1 second after user stops typing
    
    return () => {
      clearTimeout(timeoutId)
      // Reset ref if component unmounts or dependencies change
      fetchingPincodeRef.current = false
    }
  }, [formData.current_address.city, formData.current_address.state, formData.current_address.pincode])

  // Fetch tenant company name for Employee ID/Code prefix (e.g. ETELIOS-SALES-001, ACME-2024-001)
  // Uses: API /api/tenants/company → company name → uppercase alphanumeric prefix → setCompanyName
  useEffect(() => {
    const setPrefixFromName = (name: string) => {
      if (!name) return
      const prefix = name.toUpperCase().replace(/[^A-Z0-9]/g, '').substring(0, 10)
      setCompanyName(prefix || 'ETELIOS')
    }

    const fetchCompanyName = async () => {
      setIsLoadingCompany(true)
      try {
        // 1) Prefer localStorage (user_data) to avoid API 404 when HRMS is embedded in shell
        const userData = typeof localStorage !== 'undefined' ? readUserDataJson() : null
        if (userData) {
          try {
            const user = JSON.parse(userData)
            const name = user?.companyName || (user as { company?: { name?: string } })?.company?.name || ''
            if (name) {
              setPrefixFromName(name)
              return
            }
          } catch {
            // ignore parse error, fall through to API
          }
        }

        // 2) Try same-origin API (HRMS)
        const envBase = (typeof process !== 'undefined' && process.env?.NEXT_PUBLIC_BASE_PATH) || ''
        const pathBase = typeof window !== 'undefined' && window.location.pathname.startsWith('/hrms') ? '/hrms' : ''
        const base = envBase || pathBase
        const url = `${base}/api/tenants/company`
        const response = await fetch(url, {
          method: 'GET',
          headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
          credentials: 'include',
        })

        let res = response
        if (response.status === 404 && typeof window !== 'undefined') {
          const altBase = base ? '' : '/hrms'
          const altUrl = `${altBase}/api/tenants/company`
          if (altUrl !== url) {
            const alt = await fetch(altUrl, {
              method: 'GET',
              headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
              credentials: 'include',
            })
            if (alt.ok) res = alt
          }
        }

        if (res.ok) {
          const data = await res.json()
          const name = data.data?.name || data.name || ''
          if (name) setPrefixFromName(name)
        }
      } catch {
        // Already tried localStorage first; no need to log
      } finally {
        setIsLoadingCompany(false)
      }
    }

    fetchCompanyName()
  }, [])

  useEffect(() => {
    // Load saved data
    const savedData = localStorage.getItem('onboarding-data')
    if (savedData) {
      try {
        const data = JSON.parse(savedData)
        if (data.basicInfo) {
          setFormData(data.basicInfo)
          // Set city search to saved city value
          if (data.basicInfo.current_address?.city) {
            setCitySearch(data.basicInfo.current_address.city)
          }
        }
      } catch (e) {
        console.error('Error loading saved data:', e)
      }
    }

    // Auto-generate Employee ID and Code (only after company name is loaded)
    if (!isLoadingCompany) {
      if (!formData.employee_id || employeeIdMode === 'auto') {
        const timestamp = Date.now().toString().slice(-6)
        setFormData(prev => ({
          ...prev,
          employee_id: `EMP-${new Date().getFullYear()}-${timestamp.padStart(3, '0')}`
        }))
      }
      if (!formData.code || codeMode === 'auto') {
        const timestamp = Date.now().toString().slice(-6)
        setFormData(prev => ({
          ...prev,
          code: `${companyName}-SALES-${timestamp.padStart(3, '0')}`
        }))
      }
    }
  }, [isLoadingCompany, companyName])

  const handleInputChange = (field: string, value: string) => {
    if (field.includes('.')) {
      const [parent, child] = field.split('.')
      setFormData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent as keyof typeof prev] as any,
          [child]: value
        }
      }))
    } else {
      setFormData(prev => ({
        ...prev,
        [field]: value
      }))
    }
    // Clear error on change
    if (errors[field]) {
      setErrors(prev => {
        const newErrors = { ...prev }
        delete newErrors[field]
        return newErrors
      })
    }
  }

  const validateForm = (): boolean => {
    const newErrors: { [key: string]: string } = {}

    if (!formData.employee_id) newErrors.employee_id = 'Employee ID is required'
    if (!formData.code) newErrors.code = 'Code is required'
    if (!formData.name) newErrors.name = 'Full Name is required'
    if (!formData.email) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email format'
    }
    if (!formData.phone) {
      newErrors.phone = 'Phone is required'
    } else {
      // Extract only digits from phone number
      const phoneDigits = formData.phone.replace(/\D/g, '')
      
      // Check if it's a valid Indian mobile number
      // Should be 10 digits starting with 6, 7, 8, or 9
      // OR 12 digits starting with 91 followed by valid 10-digit number
      const isValid10Digit = /^[6-9]\d{9}$/.test(phoneDigits)
      const isValid12Digit = /^91[6-9]\d{9}$/.test(phoneDigits)
      
      if (!isValid10Digit && !isValid12Digit) {
        newErrors.phone = 'Please enter a valid Indian mobile number (10 digits starting with 6-9)'
      }
    }
    if (!formData.date_of_birth) newErrors.date_of_birth = 'Date of Birth is required'
    if (!formData.gender) newErrors.gender = 'Gender is required'
    if (!formData.current_address.address_line_1) newErrors['current_address.address_line_1'] = 'Address Line 1 is required'
    if (!formData.current_address.city) newErrors['current_address.city'] = 'City is required'
    if (!formData.current_address.state) newErrors['current_address.state'] = 'State is required'
    if (!formData.current_address.pincode) {
      newErrors['current_address.pincode'] = 'Pincode is required'
    } else if (!/^\d{6}$/.test(formData.current_address.pincode)) {
      newErrors['current_address.pincode'] = 'Pincode must be 6 digits'
    }

    // Emergency contact validation
    if (!formData.emergency_contact.name) {
      newErrors['emergency_contact.name'] = 'Emergency contact name is required'
    }
    if (!formData.emergency_contact.relationship) {
      newErrors['emergency_contact.relationship'] = 'Relationship is required'
    }
    if (!formData.emergency_contact.phone) {
      newErrors['emergency_contact.phone'] = 'Emergency contact phone is required'
    } else {
      const phoneDigits = formData.emergency_contact.phone.replace(/\D/g, '')
      const isValid10Digit = /^[6-9]\d{9}$/.test(phoneDigits)
      const isValid12Digit = /^91[6-9]\d{9}$/.test(phoneDigits)
      
      if (!isValid10Digit && !isValid12Digit) {
        newErrors['emergency_contact.phone'] = 'Please enter a valid Indian mobile number (10 digits starting with 6-9)'
      }
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSaveDraft = async () => {
    setIsSaving(true)
    setStepError('')
    try {
      const savedData = JSON.parse(localStorage.getItem('onboarding-data') || '{}')
      savedData.basicInfo = formData
      localStorage.setItem('onboarding-data', JSON.stringify(savedData))

      // Save to API
      const { apiClient } = await import('@etelios/shared/lib/api-client')
      const response = await apiClient.post('/api/hr/onboarding/draft', { step: 1, data: formData })
      const result = response.data

      if (!result) {
        throw new Error('Failed to save draft')
      }
    } catch (error) {
      console.error('Error saving draft:', error)
      setStepError('Draft save failed')
    } finally {
      setIsSaving(false)
    }
  }

  const handleNext = () => {
    if (!validateForm()) {
      return
    }

    // Save to localStorage
    const savedData = JSON.parse(localStorage.getItem('onboarding-data') || '{}')
    savedData.basicInfo = formData
    localStorage.setItem('onboarding-data', JSON.stringify(savedData))

    router.push('/employees/onboarding/step2')
  }

  const formatAadhar = (value: string) => {
    const numbers = value.replace(/\D/g, '')
    if (numbers.length <= 12) {
      return numbers.match(/.{1,4}/g)?.join(' ') || numbers
    }
    return numbers.slice(0, 12).match(/.{1,4}/g)?.join(' ') || numbers.slice(0, 12)
  }

  const formatPhone = (value: string, previousValue?: string) => {
    // Remove all non-digit characters
    const numbers = value.replace(/\D/g, '')
    const prevNumbers = previousValue ? previousValue.replace(/\D/g, '') : ''
    
    // If user is deleting (current length is less than previous), allow deletion
    if (previousValue && numbers.length < prevNumbers.length) {
      // Allow deletion - return the raw numbers without formatting
      return numbers
    }
    
    // Handle different input scenarios
    if (numbers.length === 0) return ''
    
    // Limit to maximum 10 digits (or 12 if starting with 91)
    let finalNumbers = numbers
    
    // If starts with 91, allow up to 12 digits
    if (numbers.startsWith('91')) {
      if (numbers.length > 12) {
        // Prevent input beyond 12 digits
        finalNumbers = numbers.slice(0, 12)
      }
      // If exactly 12 digits, format it
      if (finalNumbers.length === 12) {
        const phoneNumber = finalNumbers.slice(2)
        return `+91 ${phoneNumber.slice(0, 5)} ${phoneNumber.slice(5)}`
      }
      // If less than 12 but more than 2, return as is (user is still typing)
      return finalNumbers
    }
    
    // For numbers not starting with 91, limit to 10 digits maximum
    // CRITICAL: Prevent input beyond 10 digits
    if (numbers.length > 10) {
      finalNumbers = numbers.slice(0, 10)
    }
    
    // For partial input (less than 10 digits), just return the numbers (for better UX while typing)
    if (finalNumbers.length < 10) {
      return finalNumbers
    }
    
    // If it's a 10-digit number starting with 6-9 (most common case)
    if (finalNumbers.length === 10 && /^[6-9]/.test(finalNumbers)) {
      return `+91 ${finalNumbers.slice(0, 5)} ${finalNumbers.slice(5)}`
    }
    
    // If it's 11 digits and starts with 0 (remove leading 0)
    if (finalNumbers.length === 11 && finalNumbers.startsWith('0')) {
      const phoneNumber = finalNumbers.slice(1)
      if (/^[6-9]/.test(phoneNumber) && phoneNumber.length === 10) {
        return `+91 ${phoneNumber.slice(0, 5)} ${phoneNumber.slice(5)}`
      }
    }
    
    // If none of the above, return just the numbers (but limited to 10)
    return finalNumbers
  }

  const progress = (() => {
    const required = ['employee_id', 'code', 'name', 'email', 'phone', 'date_of_birth', 'current_address']
    const filled = required.filter(field => {
      if (field === 'current_address') {
        return formData.current_address.address_line_1 && formData.current_address.city && 
               formData.current_address.state && formData.current_address.pincode
      }
      return formData[field as keyof typeof formData]
    })
    return Math.round((filled.length / required.length) * 100)
  })()

  // All Indian States and Union Territories
  const indianStates = [
    // States (A-Z)
    'Andhra Pradesh',
    'Arunachal Pradesh',
    'Assam',
    'Bihar',
    'Chhattisgarh',
    'Goa',
    'Gujarat',
    'Haryana',
    'Himachal Pradesh',
    'Jharkhand',
    'Karnataka',
    'Kerala',
    'Madhya Pradesh',
    'Maharashtra',
    'Manipur',
    'Meghalaya',
    'Mizoram',
    'Nagaland',
    'Odisha',
    'Punjab',
    'Rajasthan',
    'Sikkim',
    'Tamil Nadu',
    'Telangana',
    'Tripura',
    'Uttar Pradesh',
    'Uttarakhand',
    'West Bengal',
    // Union Territories
    'Andaman and Nicobar Islands',
    'Chandigarh',
    'Dadra and Nagar Haveli and Daman and Diu',
    'Delhi',
    'Jammu and Kashmir',
    'Ladakh',
    'Lakshadweep',
    'Puducherry'
  ]

  // Popular cities by state (for autocomplete suggestions)
  const citiesByState: Record<string, string[]> = {
    'Andhra Pradesh': ['Hyderabad', 'Visakhapatnam', 'Vijayawada', 'Guntur', 'Nellore', 'Rajahmundry', 'Kurnool', 'Tirupati', 'Kakinada', 'Kadapa'],
    'Arunachal Pradesh': ['Itanagar', 'Naharlagun', 'Pasighat', 'Tawang', 'Bomdila', 'Ziro', 'Along', 'Tezu', 'Daporijo', 'Anini'],
    'Assam': ['Guwahati', 'Silchar', 'Dibrugarh', 'Jorhat', 'Nagaon', 'Tinsukia', 'Tezpur', 'Bongaigaon', 'Dhubri', 'Sivasagar'],
    'Bihar': ['Patna', 'Gaya', 'Bhagalpur', 'Muzaffarpur', 'Darbhanga', 'Purnia', 'Arrah', 'Katihar', 'Munger', 'Chapra'],
    'Chhattisgarh': ['Raipur', 'Bhilai', 'Bilaspur', 'Durg', 'Korba', 'Raigarh', 'Jagdalpur', 'Ambikapur', 'Rajnandgaon', 'Dhamtari'],
    'Goa': ['Panaji', 'Margao', 'Vasco da Gama', 'Mapusa', 'Ponda', 'Mormugao', 'Bicholim', 'Curchorem', 'Valpoi', 'Canacona'],
    'Gujarat': ['Ahmedabad', 'Surat', 'Vadodara', 'Rajkot', 'Bhavnagar', 'Jamnagar', 'Gandhinagar', 'Anand', 'Bharuch', 'Mehsana'],
    'Haryana': ['Gurgaon', 'Faridabad', 'Panipat', 'Ambala', 'Yamunanagar', 'Rohtak', 'Hisar', 'Karnal', 'Sonipat', 'Panchkula'],
    'Himachal Pradesh': ['Shimla', 'Mandi', 'Solan', 'Dharamshala', 'Kullu', 'Chamba', 'Bilaspur', 'Una', 'Hamirpur', 'Kangra'],
    'Jharkhand': ['Ranchi', 'Jamshedpur', 'Dhanbad', 'Bokaro', 'Hazaribagh', 'Deoghar', 'Giridih', 'Ramgarh', 'Medininagar', 'Chaibasa'],
    'Karnataka': ['Bangalore', 'Mysore', 'Hubli', 'Mangalore', 'Belgaum', 'Gulbarga', 'Davangere', 'Bellary', 'Bijapur', 'Shimoga'],
    'Kerala': ['Thiruvananthapuram', 'Kochi', 'Kozhikode', 'Thrissur', 'Kollam', 'Alappuzha', 'Palakkad', 'Kannur', 'Kottayam', 'Malappuram'],
    'Madhya Pradesh': ['Bhopal', 'Indore', 'Gwalior', 'Jabalpur', 'Ujjain', 'Raipur', 'Sagar', 'Satna', 'Ratlam', 'Rewa'],
    'Maharashtra': ['Mumbai', 'Pune', 'Nagpur', 'Nashik', 'Aurangabad', 'Solapur', 'Thane', 'Kalyan', 'Vasai', 'Amravati'],
    'Manipur': ['Imphal', 'Thoubal', 'Bishnupur', 'Churachandpur', 'Ukhrul', 'Kakching', 'Senapati', 'Tamenglong', 'Jiribam', 'Kangpokpi'],
    'Meghalaya': ['Shillong', 'Tura', 'Jowai', 'Nongpoh', 'Nongstoin', 'Williamnagar', 'Baghmara', 'Resubelpara', 'Mairang', 'Mawkyrwat'],
    'Mizoram': ['Aizawl', 'Lunglei', 'Saiha', 'Champhai', 'Kolasib', 'Serchhip', 'Lawngtlai', 'Mamit', 'Hnahthial', 'Khawzawl'],
    'Nagaland': ['Kohima', 'Dimapur', 'Mokokchung', 'Tuensang', 'Wokha', 'Zunheboto', 'Phek', 'Mon', 'Kiphire', 'Longleng'],
    'Odisha': ['Bhubaneswar', 'Cuttack', 'Rourkela', 'Berhampur', 'Sambalpur', 'Puri', 'Baleshwar', 'Baripada', 'Jharsuguda', 'Bhadrak'],
    'Punjab': ['Ludhiana', 'Amritsar', 'Jalandhar', 'Patiala', 'Bathinda', 'Mohali', 'Hoshiarpur', 'Batala', 'Pathankot', 'Moga'],
    'Rajasthan': ['Jaipur', 'Jodhpur', 'Kota', 'Bikaner', 'Ajmer', 'Udaipur', 'Bhilwara', 'Alwar', 'Bharatpur', 'Sikar'],
    'Sikkim': ['Gangtok', 'Namchi', 'Mangan', 'Gyalshing', 'Singtam', 'Rangpo', 'Jorethang', 'Ravangla', 'Pakyong', 'Soreng'],
    'Tamil Nadu': ['Chennai', 'Coimbatore', 'Madurai', 'Tiruchirappalli', 'Salem', 'Tirunelveli', 'Erode', 'Vellore', 'Thanjavur', 'Dindigul'],
    'Telangana': ['Hyderabad', 'Warangal', 'Nizamabad', 'Karimnagar', 'Ramagundam', 'Khammam', 'Mahbubnagar', 'Nalgonda', 'Adilabad', 'Siddipet'],
    'Tripura': ['Agartala', 'Udaipur', 'Dharmanagar', 'Kailasahar', 'Belonia', 'Khowai', 'Ambassa', 'Kumarghat', 'Sabroom', 'Teliamura'],
    'Uttar Pradesh': ['Lucknow', 'Kanpur', 'Agra', 'Varanasi', 'Meerut', 'Allahabad', 'Bareilly', 'Aligarh', 'Moradabad', 'Saharanpur'],
    'Uttarakhand': ['Dehradun', 'Haridwar', 'Roorkee', 'Haldwani', 'Rudrapur', 'Kashipur', 'Rishikesh', 'Nainital', 'Mussoorie', 'Almora'],
    'West Bengal': ['Kolkata', 'Howrah', 'Durgapur', 'Asansol', 'Siliguri', 'Bardhaman', 'Malda', 'Kharagpur', 'Ranaghat', 'Jalpaiguri'],
    // Union Territories
    'Andaman and Nicobar Islands': ['Port Blair', 'Diglipur', 'Mayabunder', 'Rangat', 'Car Nicobar', 'Hut Bay', 'Bamboo Flat', 'Garacharma', 'Bakultala', 'Prothrapur'],
    'Chandigarh': ['Chandigarh', 'Sector 17', 'Sector 35', 'Sector 22', 'Sector 43', 'Manimajra', 'Industrial Area', 'Sector 18', 'Sector 19', 'Sector 20'],
    'Dadra and Nagar Haveli and Daman and Diu': ['Silvassa', 'Daman', 'Diu', 'Naroli', 'Vapi', 'Amli', 'Kadaiya', 'Masat', 'Rakholi', 'Khanvel'],
    'Delhi': ['New Delhi', 'Delhi', 'Noida', 'Gurgaon', 'Faridabad', 'Ghaziabad', 'Dwarka', 'Rohini', 'Pitampura', 'Laxmi Nagar'],
    'Jammu and Kashmir': ['Srinagar', 'Jammu', 'Anantnag', 'Baramulla', 'Sopore', 'Kathua', 'Udhampur', 'Rajouri', 'Poonch', 'Kupwara'],
    'Ladakh': ['Leh', 'Kargil', 'Nubra', 'Zanskar', 'Drass', 'Padum', 'Diskit', 'Hemis', 'Alchi', 'Lamayuru'],
    'Lakshadweep': ['Kavaratti', 'Agatti', 'Amini', 'Andrott', 'Kadmat', 'Kalpeni', 'Kiltan', 'Minicoy', 'Chetlat', 'Bitra'],
    'Puducherry': ['Puducherry', 'Karaikal', 'Mahe', 'Yanam', 'Ozhukarai', 'Villianur', 'Bahour', 'Nettapakkam', 'Ariyankuppam', 'Mannadipet']
  }

  return (
    <AppLayout>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
          {/* Header */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
              <Link href="/employees/onboarding">
                <Button variant="outline" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back
                </Button>
              </Link>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">Step 1: Basic Information</h1>
            {stepError && (
              <div className="bg-red-50 border border-red-200 rounded p-3 text-red-700 text-sm mb-4">
                {stepError}
              </div>
            )}
            <p className="text-gray-600 dark:text-gray-400">Enter personal details and contact information</p>
          </div>

          {/* Progress Bar */}
          <Card className="mb-6 border-gray-200 dark:border-gray-700">
            <CardContent className="p-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-900 dark:text-gray-100 font-medium">Step 1 Progress</span>
                  <span className="text-blue-600 dark:text-blue-400 font-semibold">{progress}%</span>
                </div>
                <Progress value={progress} className="h-2" />
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Form */}
            <div className="lg:col-span-2 space-y-6">
              <Card className="border-gray-200 dark:border-gray-700 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-xl text-gray-900 dark:text-gray-100">Personal Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Employee ID */}
                  <div className="space-y-2">
                    <Label htmlFor="employee_id" className="text-gray-900 dark:text-gray-100">
                      Employee ID <span className="text-red-500 dark:text-red-400">*</span>
                    </Label>
                    <div className="flex gap-2">
                      <div className="flex gap-2 flex-1">
                        <Button
                          type="button"
                          variant={employeeIdMode === 'auto' ? 'default' : 'outline'}
                          size="sm"
                          onClick={() => {
                            setEmployeeIdMode('auto')
                            const timestamp = Date.now().toString().slice(-6)
                            // Generate prefix from company name for Employee ID
                            const companyPrefix = companyName.substring(0, 3) // Use first 3 chars
                            setFormData(prev => ({
                              ...prev,
                              employee_id: `${companyPrefix}-${new Date().getFullYear()}-${timestamp.padStart(3, '0')}`
                            }))
                          }}
                          className="text-xs"
                          disabled={isLoadingCompany}
                        >
                          Auto-Generate
                        </Button>
                        <Button
                          type="button"
                          variant={employeeIdMode === 'manual' ? 'default' : 'outline'}
                          size="sm"
                          onClick={() => setEmployeeIdMode('manual')}
                          className="text-xs"
                        >
                          Manual Entry
                        </Button>
                      </div>
                      <Input
                        id="employee_id"
                        value={formData.employee_id}
                        onChange={(e) => handleInputChange('employee_id', e.target.value)}
                        disabled={employeeIdMode === 'auto'}
                        className={`flex-1 ${errors.employee_id ? 'border-red-500 dark:border-red-400' : ''}`}
                        placeholder={isLoadingCompany ? "Loading..." : `${companyName.substring(0, 3)}-2024-001`}
                      />
                    </div>
                    {errors.employee_id && <p className="text-sm text-red-500 dark:text-red-400">{errors.employee_id}</p>}
                  </div>

                  {/* Code */}
                  <div className="space-y-2">
                    <Label htmlFor="code" className="text-gray-900 dark:text-gray-100">
                      Code <span className="text-red-500 dark:text-red-400">*</span>
                    </Label>
                    <div className="flex gap-2">
                      <Button
                        type="button"
                        variant={codeMode === 'auto' ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => {
                          setCodeMode('auto')
                          const timestamp = Date.now().toString().slice(-6)
                          setFormData(prev => ({
                            ...prev,
                            code: `${companyName}-SALES-${timestamp.padStart(3, '0')}`
                          }))
                        }}
                        className="text-xs"
                        disabled={isLoadingCompany}
                      >
                        Auto-Generate
                      </Button>
                      <Input
                        id="code"
                        value={formData.code}
                        onChange={(e) => handleInputChange('code', e.target.value)}
                        disabled={codeMode === 'auto'}
                        className={`flex-1 ${errors.code ? 'border-red-500 dark:border-red-400' : ''}`}
                        placeholder={`${companyName}-SALES-001`}
                      />
                    </div>
                    {errors.code && <p className="text-sm text-red-500 dark:text-red-400">{errors.code}</p>}
                  </div>

                  {/* Full Name */}
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-gray-900 dark:text-gray-100">
                      Full Name <span className="text-red-500 dark:text-red-400">*</span>
                    </Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      className={errors.name ? 'border-red-500 dark:border-red-400' : ''}
                      placeholder="Rajesh Kumar"
                    />
                    {errors.name && <p className="text-sm text-red-500 dark:text-red-400">{errors.name}</p>}
                  </div>

                  {/* Father Name */}
                  <div className="space-y-2">
                    <Label htmlFor="father_name" className="text-gray-900 dark:text-gray-100">Father Name</Label>
                    <Input
                      id="father_name"
                      value={formData.father_name}
                      onChange={(e) => handleInputChange('father_name', e.target.value)}
                      placeholder="Father's name"
                    />
                  </div>

                  {/* Date of Birth */}
                  <DatePicker
                    label="Date of Birth"
                    value={formData.date_of_birth}
                    onChange={(value) => handleInputChange('date_of_birth', value)}
                    max={new Date().toISOString().split('T')[0]}
                    required
                    error={errors.date_of_birth}
                    className="w-full"
                  />

                  {/* Gender */}
                  <div className="space-y-2">
                    <Label htmlFor="gender" className="text-gray-900 dark:text-gray-100">
                      Gender <span className="text-red-500 dark:text-red-400">*</span>
                    </Label>
                    <Select 
                      value={formData.gender} 
                      onValueChange={(value) => handleInputChange('gender', value)}
                    >
                      <SelectTrigger 
                        id="gender"
                        className={errors.gender ? 'border-red-500 dark:border-red-400' : ''}
                      >
                        <SelectValue placeholder="Select gender" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Male">Male</SelectItem>
                        <SelectItem value="Female">Female</SelectItem>
                        <SelectItem value="Other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                    {errors.gender && <p className="text-sm text-red-500 dark:text-red-400">{errors.gender}</p>}
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-gray-900 dark:text-gray-100">
                      Email Address <span className="text-red-500 dark:text-red-400">*</span>
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className={errors.email ? 'border-red-500 dark:border-red-400' : ''}
                      placeholder="rajesh.kumar@company.com"
                    />
                    {errors.email && <p className="text-sm text-red-500 dark:text-red-400">{errors.email}</p>}
                  </div>

                  {/* Phone */}
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-gray-900 dark:text-gray-100">
                      Phone Number <span className="text-red-500 dark:text-red-400">*</span>
                    </Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => {
                        const newValue = formatPhone(e.target.value, formData.phone)
                        handleInputChange('phone', newValue)
                      }}
                      onKeyDown={(e) => {
                        // Allow backspace, delete, arrow keys, and other navigation keys
                        if (e.key === 'Backspace' || e.key === 'Delete' || 
                            e.key.startsWith('Arrow') || e.key === 'Home' || e.key === 'End' ||
                            (e.ctrlKey && (e.key === 'a' || e.key === 'c' || e.key === 'v' || e.key === 'x'))) {
                          return // Allow these keys
                        }
                        // Prevent non-numeric input
                        if (!/[0-9]/.test(e.key) && !e.ctrlKey && !e.metaKey) {
                          e.preventDefault()
                          return
                        }
                        // Prevent input if already 10 digits (extract digits from current value)
                        const currentDigits = formData.phone.replace(/\D/g, '')
                        if (currentDigits.length >= 10 && /[0-9]/.test(e.key)) {
                          e.preventDefault()
                        }
                      }}
                      className={errors.phone ? 'border-red-500 dark:border-red-400' : ''}
                      placeholder="Enter 10-digit mobile number"
                    />
                    {errors.phone && <p className="text-sm text-red-500 dark:text-red-400">{errors.phone}</p>}
                  </div>

                  {/* Aadhar Number */}
                  <div className="space-y-2">
                    <Label htmlFor="aadhar_number" className="text-gray-900 dark:text-gray-100">Aadhar Number</Label>
                    <Input
                      id="aadhar_number"
                      value={formData.aadhar_number}
                      onChange={(e) => handleInputChange('aadhar_number', formatAadhar(e.target.value))}
                      maxLength={14}
                      placeholder="XXXX XXXX XXXX"
                      className="font-mono"
                    />
                    <p className="text-xs text-gray-600 dark:text-gray-400">Format: XXXX XXXX XXXX (12 digits)</p>
                  </div>

                  {/* Current Address */}
                  <div className="space-y-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Current Address</h3>
                    
                    <div className="space-y-2">
                      <Label htmlFor="address_line_1" className="text-gray-900 dark:text-gray-100">
                        Address Line 1 <span className="text-red-500 dark:text-red-400">*</span>
                      </Label>
                      <Input
                        id="address_line_1"
                        value={formData.current_address.address_line_1}
                        onChange={(e) => handleInputChange('current_address.address_line_1', e.target.value)}
                        className={errors['current_address.address_line_1'] ? 'border-red-500 dark:border-red-400' : ''}
                        placeholder="Street address"
                      />
                      {errors['current_address.address_line_1'] && (
                        <p className="text-sm text-red-500 dark:text-red-400">{errors['current_address.address_line_1']}</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="address_line_2" className="text-gray-900 dark:text-gray-100">Address Line 2</Label>
                      <Input
                        id="address_line_2"
                        value={formData.current_address.address_line_2}
                        onChange={(e) => handleInputChange('current_address.address_line_2', e.target.value)}
                        placeholder="Apt, Building, etc."
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div className="space-y-2 relative">
                        <Label htmlFor="city" className="text-gray-900 dark:text-gray-100">
                          City <span className="text-red-500 dark:text-red-400">*</span>
                        </Label>
                        <div className="relative">
                          <Input
                            id="city"
                            value={citySearch}
                            onChange={(e) => {
                              const value = e.target.value
                              setCitySearch(value)
                              handleInputChange('current_address.city', value)
                              setShowCityDropdown(true)
                            }}
                            onFocus={() => {
                              if (formData.current_address.state) {
                                setShowCityDropdown(true)
                              }
                            }}
                            onBlur={() => {
                              // Delay to allow click on dropdown item
                              setTimeout(() => setShowCityDropdown(false), 200)
                            }}
                            className={errors['current_address.city'] ? 'border-red-500 dark:border-red-400' : ''}
                            placeholder={formData.current_address.state ? "Type to search city..." : "Select state first"}
                            disabled={!formData.current_address.state}
                          />
                          {showCityDropdown && filteredCities.length > 0 && formData.current_address.state && (
                            <div className="absolute z-50 w-full mt-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-md shadow-lg max-h-60 overflow-auto">
                              {filteredCities.map((city) => (
                                <button
                                  key={city}
                                  type="button"
                                  onClick={() => {
                                    setCitySearch(city)
                                    handleInputChange('current_address.city', city)
                                    setShowCityDropdown(false)
                                  }}
                                  className="w-full text-left px-4 py-2 hover:bg-gray-100 dark:bg-gray-700 text-sm text-gray-900 dark:text-gray-100"
                                >
                                  {city}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                        {errors['current_address.city'] && (
                          <p className="text-sm text-red-500 dark:text-red-400">{errors['current_address.city']}</p>
                        )}
                        {formData.current_address.state && filteredCities.length === 0 && citySearch && (
                          <p className="text-xs text-gray-600 dark:text-gray-400">City not found in list. You can type custom city name.</p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="state" className="text-gray-900 dark:text-gray-100">
                          State <span className="text-red-500 dark:text-red-400">*</span>
                        </Label>
                        <Select
                          value={formData.current_address.state}
                          onValueChange={(value) => {
                            handleInputChange('current_address.state', value)
                            // Reset city when state changes
                            setCitySearch('')
                            handleInputChange('current_address.city', '')
                            setShowCityDropdown(false)
                          }}
                        >
                          <SelectTrigger className={errors['current_address.state'] ? 'border-red-500 dark:border-red-400' : ''}>
                            <SelectValue placeholder="Select State" />
                          </SelectTrigger>
                          <SelectContent className="max-h-[300px]">
                            {indianStates.map((state) => (
                              <SelectItem key={state} value={state}>
                                {state}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        {errors['current_address.state'] && (
                          <p className="text-sm text-red-500 dark:text-red-400">{errors['current_address.state']}</p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="pincode" className="text-gray-900 dark:text-gray-100">
                          Pincode <span className="text-red-500 dark:text-red-400">*</span>
                          {isFetchingPincode && (
                            <span className="ml-2 text-xs text-blue-600 dark:text-blue-400">(Auto-fetching...)</span>
                          )}
                        </Label>
                        <div className="relative">
                          <Input
                            id="pincode"
                            value={formData.current_address.pincode}
                            onChange={(e) => {
                              handleInputChange('current_address.pincode', e.target.value.replace(/\D/g, '').slice(0, 6))
                              setPincodeError(null) // Clear error when user types
                            }}
                            className={errors['current_address.pincode'] ? 'border-red-500 dark:border-red-400' : ''}
                            placeholder={isFetchingPincode ? "Fetching..." : "400001"}
                            maxLength={6}
                            disabled={isFetchingPincode}
                          />
                          {isFetchingPincode && (
                            <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-[#2563EB]"></div>
                            </div>
                          )}
                        </div>
                        {pincodeError && !isFetchingPincode && (
                          <p className="text-xs text-amber-500 dark:text-amber-400">{pincodeError}</p>
                        )}
                        {errors['current_address.pincode'] && (
                          <p className="text-sm text-red-500 dark:text-red-400">{errors['current_address.pincode']}</p>
                        )}
                        {formData.current_address.city && formData.current_address.state && !formData.current_address.pincode && !isFetchingPincode && (
                          <p className="text-xs text-gray-600 dark:text-gray-400">
                            Pincode will be auto-filled. Please verify accuracy for your specific area.
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Emergency Contact */}
              <Card className="bg-white/90 dark:bg-gray-800/90 border-gray-200 dark:border-gray-700 shadow-sm">
                <CardHeader className="pb-3 border-b border-gray-200 dark:border-gray-700">
                  <CardTitle className="flex items-center space-x-2 text-lg text-gray-900 dark:text-gray-100">
                    <Phone className="h-5 w-5 text-red-600 dark:text-red-500" />
                    <span>Emergency Contact</span>
                  </CardTitle>
                  <CardDescription className="text-gray-600 dark:text-gray-400">Contact person in case of emergency</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 pt-4">
                  <div className="space-y-2">
                    <Label htmlFor="emergency_contact.name" className="text-gray-900 dark:text-gray-100">
                      Contact Name <span className="text-red-500 dark:text-red-400">*</span>
                    </Label>
                    <Input
                      id="emergency_contact.name"
                      value={formData.emergency_contact.name}
                      onChange={(e) => handleInputChange('emergency_contact.name', e.target.value)}
                      placeholder="Enter emergency contact name"
                      className={errors['emergency_contact.name'] ? 'border-red-500 dark:border-red-400' : ''}
                    />
                    {errors['emergency_contact.name'] && (
                      <p className="text-sm text-red-500 dark:text-red-400">{errors['emergency_contact.name']}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="emergency_contact.relationship" className="text-gray-900 dark:text-gray-100">
                      Relationship <span className="text-red-500 dark:text-red-400">*</span>
                    </Label>
                    <Select
                      value={formData.emergency_contact.relationship}
                      onValueChange={(value) => handleInputChange('emergency_contact.relationship', value)}
                    >
                      <SelectTrigger className={errors['emergency_contact.relationship'] ? 'border-red-500 dark:border-red-400' : ''}>
                        <SelectValue placeholder="Select relationship" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Father">Father</SelectItem>
                        <SelectItem value="Mother">Mother</SelectItem>
                        <SelectItem value="Spouse">Spouse</SelectItem>
                        <SelectItem value="Sibling">Sibling</SelectItem>
                        <SelectItem value="Child">Child</SelectItem>
                        <SelectItem value="Friend">Friend</SelectItem>
                        <SelectItem value="Other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                    {errors['emergency_contact.relationship'] && (
                      <p className="text-sm text-red-500 dark:text-red-400">{errors['emergency_contact.relationship']}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="emergency_contact.phone" className="text-gray-900 dark:text-gray-100">
                      Contact Number <span className="text-red-500 dark:text-red-400">*</span>
                    </Label>
                    <Input
                      id="emergency_contact.phone"
                      type="tel"
                      value={formData.emergency_contact.phone}
                      onChange={(e) => {
                        const newValue = formatPhone(e.target.value, formData.emergency_contact.phone)
                        handleInputChange('emergency_contact.phone', newValue)
                      }}
                      onKeyDown={(e) => {
                        // Allow backspace, delete, arrow keys, and other navigation keys
                        if (e.key === 'Backspace' || e.key === 'Delete' || 
                            e.key.startsWith('Arrow') || e.key === 'Home' || e.key === 'End' ||
                            (e.ctrlKey && (e.key === 'a' || e.key === 'c' || e.key === 'v' || e.key === 'x'))) {
                          return // Allow these keys
                        }
                        // Prevent non-numeric input
                        if (!/[0-9]/.test(e.key) && !e.ctrlKey && !e.metaKey) {
                          e.preventDefault()
                          return
                        }
                        // Prevent input if already 10 digits (extract digits from current value)
                        const currentDigits = formData.emergency_contact.phone.replace(/\D/g, '')
                        if (currentDigits.length >= 10 && /[0-9]/.test(e.key)) {
                          e.preventDefault()
                        }
                      }}
                      placeholder="Enter 10-digit mobile number"
                      className={errors['emergency_contact.phone'] ? 'border-red-500 dark:border-red-400' : ''}
                    />
                    {errors['emergency_contact.phone'] && (
                      <p className="text-sm text-red-500 dark:text-red-400">{errors['emergency_contact.phone']}</p>
                    )}
                    <p className="text-xs text-gray-600 dark:text-gray-400">10-digit mobile number starting with 6-9</p>
                  </div>
                </CardContent>
              </Card>

              {/* Navigation Buttons */}
              <div className="flex justify-between gap-4">
                <Button
                  variant="outline"
                  onClick={() => router.push('/employees/onboarding')}
                  className="flex items-center gap-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Previous
                </Button>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    onClick={handleSaveDraft}
                    disabled={isSaving}
                    className="flex items-center gap-2"
                  >
                    <Save className="w-4 h-4" />
                    {isSaving ? 'Saving...' : 'Save Draft'}
                  </Button>
                  <Button
                    onClick={handleNext}
                    className="bg-blue-600 dark:bg-blue-500 hover:bg-blue-700 dark:hover:bg-blue-600 text-white flex items-center gap-2"
                  >
                    Next
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1 space-y-6">
              {/* Quick Reference */}
              <Card className="border-gray-200 dark:border-gray-700 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-lg text-gray-900 dark:text-gray-100 flex items-center gap-2">
                    <Info className="w-5 h-5" />
                    Required Fields
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                    <li className="flex items-center gap-2">
                      <span className="text-red-500 dark:text-red-400">•</span>
                      <span>Employee ID</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-red-500 dark:text-red-400">•</span>
                      <span>Code</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-red-500 dark:text-red-400">•</span>
                      <span>Full Name</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-red-500 dark:text-red-400">•</span>
                      <span>Email</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-red-500 dark:text-red-400">•</span>
                      <span>Phone</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-red-500 dark:text-red-400">•</span>
                      <span>Date of Birth</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-red-500 dark:text-red-400">•</span>
                      <span>Address Details</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              {/* Preview */}
              <Card className="border-gray-200 dark:border-gray-700 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-lg text-gray-900 dark:text-gray-100">Preview</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  <div>
                    <span className="text-gray-600 dark:text-gray-400">Employee ID:</span>
                    <p className="text-gray-900 dark:text-gray-100 font-medium">{formData.employee_id || 'Not set'}</p>
                  </div>
                  <div>
                    <span className="text-gray-600 dark:text-gray-400">Name:</span>
                    <p className="text-gray-900 dark:text-gray-100 font-medium">{formData.name || 'Not set'}</p>
                  </div>
                  <div>
                    <span className="text-gray-600 dark:text-gray-400">Status:</span>
                    <p className="text-gray-900 dark:text-gray-100 font-medium">Draft</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}
