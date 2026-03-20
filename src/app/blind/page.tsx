'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Mic, MicOff, Volume2, RefreshCw, CheckCircle2, XCircle, Loader2, ArrowLeft } from 'lucide-react'
import StarField from '@/components/StarField'
import { useRouter } from 'next/navigation'

export default function BlindModePage() {
  const router = useRouter()
  const [userName, setUserName] = useState('')
  const [question, setQuestion] = useState('')
  const [topic, setTopic] = useState('')
  const [isRecording, setIsRecording] = useState(false)
  const [transcript, setTranscript] = useState('')
  const [isEvaluating, setIsEvaluating] = useState(false)
  const [feedback, setFeedback] = useState<{ correct: boolean, score: number, feedback: string } | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  const recognitionRef = useRef<any>(null)

  useEffect(() => {
    const storedName = localStorage.getItem('userName') || 'Friend'
    setUserName(storedName)
    fetchNewQuestion(storedName)

    // Initialize Speech Recognition
    if (typeof window !== 'undefined') {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
      if (SpeechRecognition) {
        recognitionRef.current = new SpeechRecognition()
        recognitionRef.current.continuous = false
        recognitionRef.current.interimResults = false
        recognitionRef.current.lang = 'en-US'

        recognitionRef.current.onresult = (event: any) => {
          const currentTranscript = event.results[0][0].transcript
          setTranscript(currentTranscript)
          stopRecording()
          evaluateAnswer(currentTranscript)
        }

        recognitionRef.current.onend = () => {
          setIsRecording(false)
        }
      }
    }
  }, [])

  const speak = (text: string) => {
    if (typeof window !== 'undefined') {
      const synth = window.speechSynthesis
      synth.cancel() // Stop any current speech
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.rate = 0.9
      synth.speak(utterance)
    }
  }

  const fetchNewQuestion = async (name: string) => {
    setIsLoading(true)
    setFeedback(null)
    setTranscript('')
    try {
      const res = await fetch('/api/generate-question', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userName: name }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.details || data.error || 'Failed to generate question')
      
      setQuestion(data.question)
      setTopic(data.topic)
      speak(`New question for you ${name}. ${data.question}`)
    } catch (error: any) {
      console.error(error)
      const errorMsg = error.message.includes('API Key') 
        ? "Please set your Gemini API key in the environmental variables to start learning."
        : "Sorry, I had trouble getting a question. Let's try again."
      setQuestion(errorMsg)
      speak(errorMsg)
    } finally {
      setIsLoading(false)
    }
  }

  const startRecording = () => {
    if (recognitionRef.current) {
      setIsRecording(true)
      setTranscript('')
      recognitionRef.current.start()
      speak("Listening...")
    } else {
      alert("Speech recognition is not supported in this browser.")
    }
  }

  const stopRecording = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop()
      setIsRecording(false)
    }
  }

  const evaluateAnswer = async (userAnswer: string) => {
    setIsEvaluating(true)
    try {
      const res = await fetch('/api/evaluate-answer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question, userAnswer }),
      })
      const data = await res.json()
      setFeedback(data)
      speak(data.feedback)
    } catch (error) {
      console.error(error)
      speak("I couldn't check your answer. Please try again.")
    } finally {
      setIsEvaluating(false)
    }
  }

  return (
    <div className="relative min-h-screen bg-slate-950 text-white overflow-hidden flex flex-col">
      <StarField />
      
      {/* Back button - Fixed at top left */}
      <div className="absolute top-8 left-8 z-20">
        <button 
          onClick={() => router.push('/')}
          className="flex items-center gap-2 text-text-muted hover:text-white transition-all bg-white/5 hover:bg-white/10 px-4 py-2 rounded-full border border-white/10 hover:border-white/20"
          aria-label="Go back to home"
        >
          <ArrowLeft className="w-4 h-4" />
          Home
        </button>
      </div>

      <main className="flex-1 flex flex-col items-center justify-center p-6 relative z-10">
        <div className="w-full max-w-2xl space-y-12 flex flex-col items-center">
        
        {/* Topic Badge */}
        <AnimatePresence>
          {!isLoading && topic && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-blue-500/10 border border-blue-500/30 px-4 py-1.5 rounded-full text-blue-400 text-sm font-semibold tracking-wide uppercase"
            >
              {topic}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Question Area */}
        <div className="text-center space-y-6 w-full px-4">
          <AnimatePresence mode="wait">
            {isLoading ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center gap-4"
              >
                <Loader2 className="w-12 h-12 text-blue-500 animate-spin" />
                <p className="text-text-muted font-mono animate-pulse">Consulting AI Knowledge...</p>
              </motion.div>
            ) : (
              <motion.div
                key="question"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4"
              >
                <h1 className="text-3xl md:text-4xl font-black leading-tight tracking-tight px-4">
                  {question}
                </h1>
                <button 
                  onClick={() => speak(question)}
                  className="flex items-center gap-2 mx-auto text-blue-400 hover:text-blue-300 transition-colors"
                  aria-label="Repeat the question"
                >
                  <Volume2 className="w-5 h-5" />
                  <span className="text-sm font-semibold uppercase tracking-widest">Repeat Question</span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Mic / Feedback Section */}
        <div className="w-full flex flex-col items-center space-y-10">
          
          <div className="relative">
            <AnimatePresence>
              {isRecording && (
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0 }}
                  className="absolute -top-24 left-1/2 -translate-x-1/2 flex items-end gap-1 h-12"
                >
                  {[0.1, 0.4, 0.2, 0.6, 0.3].map((delay, i) => (
                    <div 
                      key={i} 
                      className="wave-bar" 
                      style={{ '--speed': '0.7s', '--delay': `${delay}s` } as any} 
                    />
                  ))}
                </motion.div>
              )}
            </AnimatePresence>

            <button
              onClick={isRecording ? stopRecording : startRecording}
              disabled={isLoading || isEvaluating}
              className={`relative z-10 w-32 h-32 rounded-full flex items-center justify-center transition-all ${
                isRecording ? 'bg-red-500 mic-recording' : 'bg-blue-600 mic-idle hover:scale-105 active:scale-95'
              } disabled:opacity-50 disabled:grayscale`}
              aria-label={isRecording ? "Stop recording" : "Start voice recording"}
            >
              {isRecording ? (
                <MicOff className="w-14 h-14 text-white" />
              ) : (
                <Mic className="w-14 h-14 text-white" />
              )}
            </button>
          </div>

          <div className="h-48 w-full flex flex-col items-center">
            <AnimatePresence mode="wait">
              {isRecording ? (
                <motion.p
                  key="listening"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-text-muted italic"
                >
                  Go ahead, I'm listening...
                </motion.p>
              ) : isEvaluating ? (
                <motion.div
                  key="evaluating"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex items-center gap-3 text-purple-400"
                >
                  <RefreshCw className="w-5 h-5 animate-spin" />
                  <span>Evaluating your answer...</span>
                </motion.div>
              ) : feedback ? (
                <motion.div
                  key="feedback"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className={`w-full max-w-lg p-6 flex flex-col items-center text-center space-y-4 ${
                    feedback.correct ? 'feedback-correct' : 'feedback-wrong'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    {feedback.correct ? (
                      <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                    ) : (
                      <XCircle className="w-8 h-8 text-red-500" />
                    )}
                    <span className={`text-2xl font-bold ${
                      feedback.correct ? 'text-emerald-400' : 'text-red-500'
                    }`}>
                      {feedback.correct ? 'Excellent!' : 'Not quite...'}
                    </span>
                  </div>
                  <p className="text-lg text-white/90 leading-relaxed font-medium">
                    {feedback.feedback}
                  </p>
                  
                  <button
                    onClick={() => fetchNewQuestion(userName)}
                    className="btn-primary px-8 py-3 rounded-xl flex items-center gap-2 mt-4"
                  >
                    Next Question
                    <ArrowLeft className="w-4 h-4 rotate-180" />
                  </button>
                </motion.div>
              ) : transcript ? (
                <motion.div
                  key="transcript"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center"
                >
                  <p className="text-text-muted text-sm uppercase tracking-widest mb-2">You said:</p>
                  <p className="text-xl font-medium text-white/80">"{transcript}"</p>
                </motion.div>
              ) : (
                <motion.p
                  key="hint"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-text-muted text-sm"
                >
                  {isLoading ? "" : "Tap the microphone and speak your answer"}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
          </div>
        </div>
      </main>

      <div className="absolute bottom-8 right-8 text-text-muted/10 pointer-events-none uppercase tracking-tighter font-black text-6xl select-none">
        BLIND MODE
      </div>
    </div>
  )
}
