'use client';

import { useState, useRef, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Search, Pencil, MessageSquare, Plus, X } from 'lucide-react'

// Avatar rules:
// 1. Not logged in -> greyscale avatar
// 2. Logged in, no photo -> first letter of name
// 3. Logged in with photo -> show profile picture
const MOCK_USER = {
  isLoggedIn: true,
  name: 'Tharun',
  photo: '/images/chatbot/user-avatar.png', // set to null to test initial-letter mode
}

function UserAvatar({ size = 42, className = '' }) {
  if (!MOCK_USER.isLoggedIn) {
    return (
      <img
        src={'/images/chatbot/user-avatar.png'}
        alt="Guest"
        className={`rounded-full object-cover grayscale ${className}`}
        style={{ width: size, height: size }}
      />
    )
  }
  if (!MOCK_USER.photo) {
    return (
      <div
        className={`rounded-full bg-[#442FC2] text-white flex items-center justify-center font-semibold ${className}`}
        style={{ width: size, height: size, fontSize: size * 0.45 }}
      >
        {MOCK_USER.name.charAt(0).toUpperCase()}
      </div>
    )
  }
  return (
    <img
      src={MOCK_USER.photo}
      alt={MOCK_USER.name}
      className={`rounded-full object-cover ${className}`}
      style={{ width: size, height: size }}
    />
  )
}

const AI_INTRO = "Hey, I'm HappyCars AI — your personal car advisor. Tell me what you're looking for today."

export default function CarGenie() {
  const [isOpen, setIsOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [chatActive, setChatActive] = useState(false)
  const [messages, setMessages] = useState([])
  const router = useRouter()
  const messagesEndRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  useEffect(() => {
    if (isOpen && chatActive) inputRef.current?.focus()
  }, [isOpen, chatActive])

  const startChat = (text) => {
    setChatActive(true)
    setMessages([
      { role: 'ai', text: AI_INTRO },
      { role: 'user', text },
    ])
    setQuery('')

    // Simulate AI reply
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          role: 'ai',
          text: "I can help you find the perfect car! Could you tell me your budget range and whether you're looking for a new or pre-owned vehicle?",
        },
      ])
    }, 1200)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!query.trim()) return

    if (!chatActive) {
      startChat(query.trim())
      return
    }

    const userMsg = query.trim()
    setMessages((prev) => [...prev, { role: 'user', text: userMsg }])
    setQuery('')

    // Simulate AI reply
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          role: 'ai',
          text: "Thanks for sharing! Let me search our marketplace for the best options that match your preferences. I'll have some recommendations for you shortly.",
        },
      ])
    }, 1000)
  }

  const handleNewConversation = () => {
    setChatActive(false)
    setMessages([])
    setQuery('')
  }

  // --- Floating Action Button (FAB) ---
  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-[#442FC2] text-white flex items-center justify-center shadow-lg hover:bg-[#3722A8] transition-colors"
        style={{ boxShadow: '0px 4px 20px rgba(68, 47, 194, 0.4)' }}
      >
        <MessageSquare size={24} />
      </button>
    )
  }

  // --- Floating Chat Panel ---
  return (
    <div
      className="fixed bottom-6 right-6 z-50 flex flex-col bg-white rounded-2xl overflow-hidden"
      style={{
        width: 'min(420px, calc(100vw - 32px))',
        height: 'min(640px, calc(100vh - 100px))',
        boxShadow: '0px 8px 40px rgba(0,0,0,0.2)',
      }}
    >
      {/* Panel Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-[#442FC2] shrink-0">
        <div className="flex items-center gap-2">
          <div
            className="w-[30px] h-[30px] rounded flex items-center justify-center cursor-pointer"
            style={{ backgroundColor: '#DD2230' }}
            onClick={() => router.push('/')}
          >
            <img src={'/images/chatbot/sidebar-logo.svg'} alt="Happy Cars" className="w-[20px] h-[18px]" />
          </div>
          <span className="font-display font-semibold text-white text-[15px]">
            CarGenie
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleNewConversation}
            className="w-7 h-7 flex items-center justify-center text-white/70 hover:text-white transition-colors"
          >
            <Pencil size={16} strokeWidth={1.5} />
          </button>
          <button
            onClick={() => setIsOpen(false)}
            className="w-7 h-7 flex items-center justify-center text-white/70 hover:text-white transition-colors"
          >
            <X size={18} />
          </button>
        </div>
      </div>

      {/* Chat Content */}
      {!chatActive ? (
        /* Landing View */
        <div className="flex-1 flex flex-col items-center justify-center gap-4 px-4 relative overflow-hidden">
          {/* Background decorative ellipses */}
          <div
            className="absolute pointer-events-none"
            style={{
              width: 400, height: 400, left: -50, top: -20,
              borderRadius: '50%', background: 'rgba(192, 209, 255, 0.25)', filter: 'blur(200px)',
            }}
          />

          {/* City skyline */}
          <img
            src={'/images/chatbot/city-skyline-b11219.png'}
            alt=""
            className="absolute bottom-0 left-0 right-0 w-full opacity-10 pointer-events-none object-cover"
            style={{ height: 120 }}
          />

          <div className="relative z-10 flex flex-col items-center gap-2 text-center">
            <h2
              className="font-sans font-bold text-black leading-[1.36em] text-[20px]"
            >
              Find Your Perfect Car, the Smart Way
            </h2>
            <p
              className="font-sans font-medium text-center text-sm"
              style={{ lineHeight: '1.625em', color: '#141414', maxWidth: 340 }}
            >
              HappyCars AI makes car searching effortless. Ask anything from model comparisons to
              EMI calculations and get instant, personalized answers.
            </p>
          </div>
        </div>
      ) : (
        /* Chat Messages View */
        <div className="flex-1 overflow-y-auto px-4 pt-4 pb-2"
          style={{
            background: 'linear-gradient(44deg, rgba(246,246,255,1) 0%, rgba(249,248,253,1) 50%, rgba(255,252,249,1) 100%)',
          }}
        >
          <div className="flex flex-col gap-4">
            {messages.map((msg, i) => (
              <ChatMessage key={i} message={msg} />
            ))}
            <div ref={messagesEndRef} />
          </div>
        </div>
      )}

      {/* Bottom: Input */}
      <div className="shrink-0 px-3 py-3 border-t border-[#E8E8E8] bg-white">
        <form
          onSubmit={handleSubmit}
          className="flex items-center justify-between rounded-full w-full"
          style={{
            padding: '10px 14px',
            background: 'rgba(255, 255, 255, 0.16)',
            boxShadow: '4px 5px 40px 0px rgba(0,0,0,0.1)',
            backdropFilter: 'blur(20px)',
          }}
        >
          <div className="flex items-center gap-2 flex-1">
            {/* Add button */}
            <button
              type="button"
              className="w-7 h-7 rounded-full flex items-center justify-center shrink-0"
              style={{ background: 'rgba(210,210,210,0.6)' }}
            >
              <Plus size={12} className="text-[#8A8A8A]" />
            </button>
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ask anything...."
              className="bg-transparent outline-none font-sans font-medium text-sm text-[#141414] placeholder-[#515151] flex-1"
            />
          </div>
          <button
            type="submit"
            className="w-6 h-6 flex items-center justify-center text-[#8A8A8A] hover:text-[#442FC2] transition-colors shrink-0"
          >
            <img src={'/images/chatbot/send-icon.svg'} alt="Send" className="w-5 h-5" />
          </button>
        </form>
      </div>
    </div>
  )
}

// --- Chat Message Bubble ---
function ChatMessage({ message }) {
  const isAI = message.role === 'ai'

  if (isAI) {
    return (
      <div className="flex items-start gap-2">
        <img
          src={'/images/chatbot/car-genie-avatar-899404.png'}
          alt="CarGenie"
          className="w-[32px] h-[35px] object-contain shrink-0"
          style={{ filter: 'drop-shadow(0px 3.86px 2.53px rgba(11,11,11,0.25))' }}
        />
        <div
          className="bg-white rounded-2xl px-3 py-3 max-w-[calc(100%-44px)]"
        >
          <p
            className="font-display font-medium text-[#363636] text-[14px]"
            style={{ lineHeight: '1.5em', letterSpacing: '0.036em' }}
          >
            {message.text}
          </p>
        </div>
      </div>
    )
  }

  // User message -- right aligned
  return (
    <div className="flex items-start justify-end gap-2">
      <div
        className="rounded-2xl px-3 py-3 max-w-[calc(100%-44px)]"
        style={{
          background: 'linear-gradient(-13deg, rgba(37,19,73,1) 0%, rgba(33,33,130,1) 100%)',
        }}
      >
        <p
          className="font-display font-medium text-white text-[14px]"
          style={{ lineHeight: '1.5em', letterSpacing: '0.036em' }}
        >
          {message.text}
        </p>
      </div>
      <div className="shrink-0">
        <UserAvatar size={30} />
      </div>
    </div>
  )
}
