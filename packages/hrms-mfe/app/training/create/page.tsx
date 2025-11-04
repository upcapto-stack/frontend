'use client'

import { useState, useRef } from 'react'
import { ArrowLeft, ArrowRight, Save, Upload, Trash2, Plus } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

type Step = 1 | 2 | 3 | 4

interface LessonForm {
  title: string
  description: string
  track: string
  subtrack: string
  duration: number
  level: string
  language: string
  validFrom: string
  validTo: string
  tags: string[]
  mediaFiles: File[]
  questions: QuizQuestion[]
  requireWatch: boolean
}

interface QuizQuestion {
  id: string
  type: 'mcq' | 'truefalse' | 'short'
  question: string
  options?: string[]
  correctAnswer: string | number
  points: number
}

export default function CreateLessonPage() {
  const router = useRouter()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [currentStep, setCurrentStep] = useState<Step>(1)
  const [isDragOver, setIsDragOver] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [isPublishing, setIsPublishing] = useState(false)
  const [showQuestionForm, setShowQuestionForm] = useState(false)
  const [editingQuestion, setEditingQuestion] = useState<QuizQuestion | null>(null)
  const [currentQuestion, setCurrentQuestion] = useState<Partial<QuizQuestion>>({
    type: 'mcq',
    question: '',
    options: ['', '', '', ''],
    correctAnswer: 0,
    points: 1
  })
  const [formData, setFormData] = useState<LessonForm>({
    title: '',
    description: '',
    track: '',
    subtrack: '',
    duration: 0,
    level: 'L0',
    language: 'english',
    validFrom: '',
    validTo: '',
    tags: [],
    mediaFiles: [],
    questions: [],
    requireWatch: false
  })

  const tracks = ['Foundations', 'Sales', 'Updates', 'Compliance']
  const subtracks = ['Basic', 'Advanced', 'Expert']
  const levels = ['L0', 'L1', 'L2', 'L3']
  const languages = [
    { value: 'hindi', label: 'Hindi' },
    { value: 'english', label: 'English' },
    { value: 'bilingual', label: 'Bilingual' }
  ]

  const handleNext = () => {
    if (currentStep < 4) {
      // Basic validation
      if (currentStep === 1 && !formData.title.trim()) {
        alert('Please enter a lesson title')
        return
      }
      setCurrentStep((prev) => (prev + 1) as Step)
    }
  }

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => (prev - 1) as Step)
    }
  }

  const handleSave = async () => {
    setIsSaving(true)
    try {
      // Save draft to localStorage or API
      const draftData = {
        ...formData,
        savedAt: new Date().toISOString()
      }
      localStorage.setItem('training_lesson_draft', JSON.stringify(draftData))
      alert('Draft saved successfully!')
    } catch (error) {
      console.error('Error saving draft:', error)
      alert('Failed to save draft. Please try again.')
    } finally {
      setIsSaving(false)
    }
  }

  // File Upload Handlers
  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    handleFiles(files)
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
    const files = Array.from(e.dataTransfer.files)
    handleFiles(files)
  }

  const handleFiles = (files: File[]) => {
    const validTypes = ['video/mp4', 'application/pdf', 'application/vnd.openxmlformats-officedocument.presentationml.presentation', 'image/jpeg', 'image/jpg']
    const validFiles = files.filter(file => {
      const isValid = validTypes.includes(file.type) || 
                     file.name.endsWith('.mp4') || 
                     file.name.endsWith('.pdf') || 
                     file.name.endsWith('.pptx') || 
                     file.name.endsWith('.jpg')
      if (!isValid) {
        alert(`${file.name} is not a supported file type. Supported: .mp4, .pdf, .pptx, .jpg`)
      }
      return isValid
    })
    
    if (validFiles.length > 0) {
      setFormData(prev => ({
        ...prev,
        mediaFiles: [...prev.mediaFiles, ...validFiles]
      }))
    }
  }

  const removeFile = (index: number) => {
    setFormData(prev => ({
      ...prev,
      mediaFiles: prev.mediaFiles.filter((_, i) => i !== index)
    }))
  }

  // Quiz Question Handlers
  const handleAddQuestion = () => {
    setShowQuestionForm(true)
    setEditingQuestion(null)
    setCurrentQuestion({
      type: 'mcq',
      question: '',
      options: ['', '', '', ''],
      correctAnswer: 0,
      points: 1
    })
  }

  const handleSaveQuestion = () => {
    if (!currentQuestion.question?.trim()) {
      alert('Please enter a question')
      return
    }

    if (currentQuestion.type === 'mcq' && (!currentQuestion.options || currentQuestion.options.filter(o => o.trim()).length < 2)) {
      alert('Please provide at least 2 options for MCQ')
      return
    }

    const question: QuizQuestion = {
      id: editingQuestion?.id || Date.now().toString(),
      type: currentQuestion.type as 'mcq' | 'truefalse' | 'short',
      question: currentQuestion.question,
      options: currentQuestion.type === 'mcq' ? currentQuestion.options : undefined,
      correctAnswer: currentQuestion.correctAnswer || 0,
      points: currentQuestion.points || 1
    }

    if (editingQuestion) {
      setFormData(prev => ({
        ...prev,
        questions: prev.questions.map(q => q.id === editingQuestion.id ? question : q)
      }))
    } else {
      setFormData(prev => ({
        ...prev,
        questions: [...prev.questions, question]
      }))
    }

    setShowQuestionForm(false)
    setEditingQuestion(null)
    setCurrentQuestion({
      type: 'mcq',
      question: '',
      options: ['', '', '', ''],
      correctAnswer: 0,
      points: 1
    })
  }

  const handleEditQuestion = (question: QuizQuestion) => {
    setEditingQuestion(question)
    setCurrentQuestion({
      type: question.type,
      question: question.question,
      options: question.options || ['', '', '', ''],
      correctAnswer: question.correctAnswer,
      points: question.points
    })
    setShowQuestionForm(true)
  }

  const handleDeleteQuestion = (id: string) => {
    if (confirm('Are you sure you want to delete this question?')) {
      setFormData(prev => ({
        ...prev,
        questions: prev.questions.filter(q => q.id !== id)
      }))
    }
  }

  const handlePublish = async () => {
    if (!formData.title.trim()) {
      alert('Please enter a lesson title')
      return
    }

    if (formData.mediaFiles.length === 0) {
      if (!confirm('No media files uploaded. Continue without media?')) {
        return
      }
    }

    setIsPublishing(true)
    try {
      // Here you would make an API call to publish the lesson
      const lessonData = {
        ...formData,
        publishedAt: new Date().toISOString()
      }
      
      console.log('Publishing lesson:', lessonData)
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      // Clear draft after publishing
      localStorage.removeItem('training_lesson_draft')
      
      alert('Lesson published successfully!')
      router.push('/training')
    } catch (error) {
      console.error('Error publishing lesson:', error)
      alert('Failed to publish lesson. Please try again.')
    } finally {
      setIsPublishing(false)
    }
  }

  return (
    <div className="p-3 sm:p-4 lg:p-6 max-w-7xl mx-auto w-full overflow-x-hidden">
      {/* Header */}
      <div className="mb-6">
        <Link href="/training">
          <Button variant="ghost" size="sm" className="mb-4">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Button>
        </Link>
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
          Create Lesson
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Step {currentStep} of 4
        </p>
      </div>

      {/* Progress Steps */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          {[1, 2, 3, 4].map((step) => (
            <div key={step} className="flex items-center flex-1">
              <div
                className={`
                  w-10 h-10 rounded-full flex items-center justify-center font-semibold
                  ${currentStep >= step
                    ? 'bg-[#0062FF] text-white'
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-500'
                  }
                `}
              >
                {step}
              </div>
              {step < 4 && (
                <div
                  className={`
                    flex-1 h-1 mx-2
                    ${currentStep > step ? 'bg-[#0062FF]' : 'bg-gray-200 dark:bg-gray-700'}
                  `}
                />
              )}
            </div>
          ))}
        </div>
        <div className="flex justify-between mt-2 text-sm">
          <span className={currentStep >= 1 ? 'text-[#0062FF] font-medium' : 'text-gray-500'}>
            Details
          </span>
          <span className={currentStep >= 2 ? 'text-[#0062FF] font-medium' : 'text-gray-500'}>
            Media
          </span>
          <span className={currentStep >= 3 ? 'text-[#0062FF] font-medium' : 'text-gray-500'}>
            Quiz
          </span>
          <span className={currentStep >= 4 ? 'text-[#0062FF] font-medium' : 'text-gray-500'}>
            Preview
          </span>
        </div>
      </div>

      {/* Step 1: Lesson Details */}
      {currentStep === 1 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle>Lesson Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="title">Title *</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="Enter lesson title"
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Enter lesson description"
                  className="mt-1"
                  rows={4}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="track">Track</Label>
                  <select
                    id="track"
                    value={formData.track}
                    onChange={(e) => setFormData({ ...formData, track: e.target.value })}
                    className="w-full mt-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800"
                  >
                    <option value="">Select track</option>
                    {tracks.map((track) => (
                      <option key={track} value={track}>
                        {track}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <Label htmlFor="subtrack">Sub-track</Label>
                  <select
                    id="subtrack"
                    value={formData.subtrack}
                    onChange={(e) => setFormData({ ...formData, subtrack: e.target.value })}
                    className="w-full mt-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800"
                  >
                    <option value="">Select sub-track</option>
                    {subtracks.map((subtrack) => (
                      <option key={subtrack} value={subtrack}>
                        {subtrack}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <Label htmlFor="duration">Duration (minutes)</Label>
                <Input
                  id="duration"
                  type="number"
                  value={formData.duration}
                  onChange={(e) => setFormData({ ...formData, duration: parseInt(e.target.value) || 0 })}
                  placeholder="e.g., 30"
                  className="mt-1"
                />
              </div>

              <div>
                <Label>Level</Label>
                <div className="flex gap-4 mt-2">
                  {levels.map((level) => (
                    <label key={level} className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="level"
                        value={level}
                        checked={formData.level === level}
                        onChange={(e) => setFormData({ ...formData, level: e.target.value })}
                        className="w-4 h-4 text-[#0062FF]"
                      />
                      <span className="text-gray-700 dark:text-gray-300">{level}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <Label>Language</Label>
                <div className="flex gap-4 mt-2">
                  {languages.map((lang) => (
                    <label key={lang.value} className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="language"
                        value={lang.value}
                        checked={formData.language === lang.value}
                        onChange={(e) => setFormData({ ...formData, language: e.target.value })}
                        className="w-4 h-4 text-[#0062FF]"
                      />
                      <span className="text-gray-700 dark:text-gray-300">{lang.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="validFrom">Valid From</Label>
                  <Input
                    id="validFrom"
                    type="date"
                    value={formData.validFrom}
                    onChange={(e) => setFormData({ ...formData, validFrom: e.target.value })}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="validTo">Valid To</Label>
                  <Input
                    id="validTo"
                    type="date"
                    value={formData.validTo}
                    onChange={(e) => setFormData({ ...formData, validTo: e.target.value })}
                    className="mt-1"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Live Preview */}
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle>Live Preview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                  {formData.title || 'Lesson Title'}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  {formData.description || 'Lesson description will appear here...'}
                </p>
                <div className="flex gap-2 flex-wrap">
                  {formData.track && (
                    <span className="px-3 py-1 bg-[#0062FF] bg-opacity-10 text-[#0062FF] rounded-lg text-sm">
                      {formData.track}
                    </span>
                  )}
                  {formData.level && (
                    <span className="px-3 py-1 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg text-sm">
                      {formData.level}
                    </span>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Step 2: Upload Media */}
      {currentStep === 2 && (
        <Card className="border-0 shadow-lg">
          <CardHeader>
            <CardTitle>Upload Media</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept=".mp4,.pdf,.pptx,.jpg,.jpeg"
              onChange={handleFileSelect}
              className="hidden"
            />
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`
                border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-colors
                ${isDragOver 
                  ? 'border-[#0062FF] bg-[#0062FF] bg-opacity-5' 
                  : 'border-gray-300 dark:border-gray-600 hover:border-[#0062FF]'
                }
              `}
            >
              <div className="space-y-4">
                <Upload className="mx-auto h-12 w-12 text-gray-400" />
                <div>
                  <p className="text-lg font-semibold text-gray-900 dark:text-white">
                    Drag & drop files here
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                    or click to browse
                  </p>
                </div>
                <p className="text-xs text-gray-400">
                  Supports .mp4, .pdf, .pptx, .jpg
                </p>
              </div>
            </div>

            {/* Uploaded Files List */}
            {formData.mediaFiles.length > 0 && (
              <div className="space-y-2">
                <Label className="text-sm font-semibold">Uploaded Files ({formData.mediaFiles.length})</Label>
                <div className="space-y-2">
                  {formData.mediaFiles.map((file, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700"
                    >
                      <div className="flex items-center gap-3 flex-1 min-w-0">
                        <div className="text-2xl">📄</div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                            {file.name}
                          </p>
                          <p className="text-xs text-gray-500">
                            {(file.size / 1024 / 1024).toFixed(2)} MB
                          </p>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation()
                          removeFile(index)
                        }}
                        className="text-red-600 hover:text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Step 3: Quiz Builder */}
      {currentStep === 3 && (
        <Card className="border-0 shadow-lg">
          <CardHeader>
            <CardTitle>Quiz Builder</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Total Questions: {formData.questions.length}
                </p>
              </div>
              <Button 
                onClick={handleAddQuestion}
                className="bg-[#0062FF] hover:bg-[#0052E6]"
              >
                <Plus className="mr-2 h-4 w-4" />
                Add Question
              </Button>
            </div>

            {/* Question Form */}
            {showQuestionForm && (
              <Card className="border-2 border-[#0062FF]">
                <CardHeader>
                  <CardTitle className="text-lg">
                    {editingQuestion ? 'Edit Question' : 'Add New Question'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label>Question Type</Label>
                    <select
                      value={currentQuestion.type}
                      onChange={(e) => {
                        const type = e.target.value as 'mcq' | 'truefalse' | 'short'
                        setCurrentQuestion({
                          ...currentQuestion,
                          type,
                          options: type === 'mcq' ? ['', '', '', ''] : undefined
                        })
                      }}
                      className="w-full mt-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800"
                    >
                      <option value="mcq">Multiple Choice (MCQ)</option>
                      <option value="truefalse">True/False</option>
                      <option value="short">Short Answer</option>
                    </select>
                  </div>

                  <div>
                    <Label>Question *</Label>
                    <Textarea
                      value={currentQuestion.question || ''}
                      onChange={(e) => setCurrentQuestion({ ...currentQuestion, question: e.target.value })}
                      placeholder="Enter your question"
                      className="mt-1"
                      rows={3}
                    />
                  </div>

                  {currentQuestion.type === 'mcq' && (
                    <div className="space-y-3">
                      <Label>Options *</Label>
                      {currentQuestion.options?.map((option, idx) => (
                        <div key={idx} className="flex items-center gap-3">
                          <input
                            type="radio"
                            name="correctAnswer"
                            checked={currentQuestion.correctAnswer === idx}
                            onChange={() => setCurrentQuestion({ ...currentQuestion, correctAnswer: idx })}
                            className="w-4 h-4 text-[#0062FF]"
                          />
                          <Input
                            value={option}
                            onChange={(e) => {
                              const newOptions = [...(currentQuestion.options || [])]
                              newOptions[idx] = e.target.value
                              setCurrentQuestion({ ...currentQuestion, options: newOptions })
                            }}
                            placeholder={`Option ${idx + 1}`}
                            className="flex-1"
                          />
                        </div>
                      ))}
                    </div>
                  )}

                  {currentQuestion.type === 'truefalse' && (
                    <div>
                      <Label>Correct Answer</Label>
                      <div className="flex gap-4 mt-2">
                        <label className="flex items-center gap-2">
                          <input
                            type="radio"
                            name="truefalse"
                            checked={currentQuestion.correctAnswer === 0}
                            onChange={() => setCurrentQuestion({ ...currentQuestion, correctAnswer: 0 })}
                            className="w-4 h-4 text-[#0062FF]"
                          />
                          <span>True</span>
                        </label>
                        <label className="flex items-center gap-2">
                          <input
                            type="radio"
                            name="truefalse"
                            checked={currentQuestion.correctAnswer === 1}
                            onChange={() => setCurrentQuestion({ ...currentQuestion, correctAnswer: 1 })}
                            className="w-4 h-4 text-[#0062FF]"
                          />
                          <span>False</span>
                        </label>
                      </div>
                    </div>
                  )}

                  <div className="flex gap-4">
                    <div className="flex-1">
                      <Label>Points</Label>
                      <Input
                        type="number"
                        value={currentQuestion.points || 1}
                        onChange={(e) => setCurrentQuestion({ ...currentQuestion, points: parseInt(e.target.value) || 1 })}
                        min="1"
                        className="mt-1"
                      />
                    </div>
                  </div>

                  <div className="flex gap-3 justify-end">
                    <Button
                      variant="outline"
                      onClick={() => {
                        setShowQuestionForm(false)
                        setEditingQuestion(null)
                        setCurrentQuestion({
                          type: 'mcq',
                          question: '',
                          options: ['', '', '', ''],
                          correctAnswer: 0,
                          points: 1
                        })
                      }}
                    >
                      Cancel
                    </Button>
                    <Button
                      onClick={handleSaveQuestion}
                      className="bg-[#0062FF] hover:bg-[#0052E6]"
                    >
                      {editingQuestion ? 'Update Question' : 'Add Question'}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Questions List */}
            {formData.questions.length > 0 ? (
              <div className="space-y-4">
                {formData.questions.map((question, index) => (
                  <Card key={question.id} className="border border-gray-200 dark:border-gray-700">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="text-sm font-semibold text-gray-500">Q{index + 1}</span>
                            <span className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded">
                              {question.type.toUpperCase()}
                            </span>
                            <span className="text-xs text-gray-500">{question.points} point(s)</span>
                          </div>
                          <p className="text-gray-900 dark:text-white font-medium mb-2">
                            {question.question}
                          </p>
                          {question.type === 'mcq' && question.options && (
                            <ul className="list-disc list-inside space-y-1 text-sm text-gray-600 dark:text-gray-400">
                              {question.options.map((option, idx) => (
                                <li key={idx} className={idx === question.correctAnswer ? 'text-green-600 dark:text-green-400 font-medium' : ''}>
                                  {option} {idx === question.correctAnswer && '✓'}
                                </li>
                              ))}
                            </ul>
                          )}
                          {question.type === 'truefalse' && (
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              Correct Answer: {question.correctAnswer === 0 ? 'True' : 'False'}
                            </p>
                          )}
                        </div>
                        <div className="flex gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleEditQuestion(question)}
                          >
                            Edit
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDeleteQuestion(question.id)}
                            className="text-red-600 hover:text-red-700"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 text-gray-500 border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-xl">
                <p>No questions added yet. Click "Add Question" to get started.</p>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Step 4: Preview */}
      {currentStep === 4 && (
        <Card className="border-0 shadow-lg">
          <CardHeader>
            <CardTitle>Preview & Publish</CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="lesson" className="w-full">
              <TabsList>
                <TabsTrigger value="lesson">Lesson</TabsTrigger>
                <TabsTrigger value="quiz">Quiz</TabsTrigger>
                <TabsTrigger value="certificate">Certificate</TabsTrigger>
              </TabsList>
              <TabsContent value="lesson" className="mt-4">
                <div className="border rounded-xl p-6 bg-gray-50 dark:bg-gray-800">
                  <p className="text-gray-600 dark:text-gray-400">Lesson preview will appear here</p>
                </div>
              </TabsContent>
              <TabsContent value="quiz" className="mt-4">
                <div className="border rounded-xl p-6 bg-gray-50 dark:bg-gray-800">
                  <p className="text-gray-600 dark:text-gray-400">Quiz preview will appear here</p>
                </div>
              </TabsContent>
              <TabsContent value="certificate" className="mt-4">
                <div className="border rounded-xl p-6 bg-gray-50 dark:bg-gray-800">
                  <p className="text-gray-600 dark:text-gray-400">Certificate preview will appear here</p>
                </div>
              </TabsContent>
            </Tabs>
            <div className="mt-6 flex items-center gap-2">
              <input
                type="checkbox"
                id="requireWatch"
                checked={formData.requireWatch}
                onChange={(e) => setFormData({ ...formData, requireWatch: e.target.checked })}
                className="w-4 h-4 text-[#0062FF] rounded"
              />
              <Label htmlFor="requireWatch" className="cursor-pointer">
                Require 75% video watch before quiz
              </Label>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row justify-between gap-4 mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
        <div className="flex gap-3">
          {currentStep > 1 && (
            <Button 
              variant="outline" 
              onClick={handleBack}
              disabled={isSaving || isPublishing}
              className="w-full sm:w-auto"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back
            </Button>
          )}
          <Button 
            variant="outline" 
            onClick={handleSave}
            disabled={isSaving || isPublishing}
            className="w-full sm:w-auto"
          >
            <Save className="mr-2 h-4 w-4" />
            {isSaving ? 'Saving...' : 'Save Draft'}
          </Button>
        </div>
        <div className="flex gap-3">
          <Link href="/training">
            <Button 
              variant="ghost"
              disabled={isSaving || isPublishing}
              className="w-full sm:w-auto"
            >
              Cancel
            </Button>
          </Link>
          {currentStep < 4 ? (
            <Button 
              className="bg-[#0062FF] hover:bg-[#0052E6] text-white w-full sm:w-auto"
              onClick={handleNext}
              disabled={isSaving || isPublishing}
            >
              Next
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          ) : (
            <Button 
              className="bg-[#0062FF] hover:bg-[#0052E6] text-white w-full sm:w-auto"
              onClick={handlePublish}
              disabled={isSaving || isPublishing}
            >
              {isPublishing ? 'Publishing...' : 'Publish Lesson'}
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
