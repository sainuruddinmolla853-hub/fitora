'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  SendIcon,
  MicIcon,
  VideoIcon,
  PlusIcon,
  ShirtIcon,
  ImageIcon,
  CameraIcon,
  CompareIcon,
  PaletteIcon,
  ScanIcon,
  CloseIcon,
} from './AuraIcons'
import type { AuraLiveCapabilities } from '@/lib/aura/capabilities'
import type { AuraPendingAttachment, AuraAttachmentIntent } from '@/lib/aura/types'

interface AuraComposerProps {
  value: string
  onChange: (value: string) => void
  onSend: () => void
  isLoading: boolean
  autoFocus?: boolean
  capabilities: AuraLiveCapabilities
  onOpenVoice: () => void
  onOpenLive: () => void
}

const MAX_TOTAL_ATTACHMENTS = 6
const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024 // 10 MB
const SUPPORTED_MIME_TYPES = ['image/jpeg', 'image/png', 'image/webp']

export default function AuraComposer({
  value,
  onChange,
  onSend,
  isLoading,
  autoFocus = false,
  capabilities,
  onOpenVoice,
  onOpenLive,
}: AuraComposerProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [isFocused, setIsFocused] = useState(false)
  const [showMenu, setShowMenu] = useState(false)

  // Drag and drop state
  const [isDragging, setIsDragging] = useState(false)
  const dragCounter = useRef(0)

  // Attachment state
  const [attachments, setAttachments] = useState<AuraPendingAttachment[]>([])
  const [currentIntent, setCurrentIntent] = useState<AuraAttachmentIntent>('outfit_photo')
  const [error, setError] = useState<string | null>(null)

  const hasText = value.trim().length > 0
  const hasAttachments = attachments.length > 0

  // Auto-resize textarea
  const adjustHeight = useCallback(() => {
    const el = textareaRef.current
    if (el) {
      el.style.height = 'auto'
      el.style.height = `${Math.min(el.scrollHeight, 140)}px`
    }
  }, [])

  useEffect(() => {
    adjustHeight()
  }, [value, adjustHeight])

  // Auto-focus safely on mount
  useEffect(() => {
    if (autoFocus && !isLoading && textareaRef.current) {
      const timer = setTimeout(() => {
        textareaRef.current?.focus()
      }, 100)
      return () => clearTimeout(timer)
    }
  }, [autoFocus, isLoading])

  // Cleanup object URLs on unmount
  useEffect(() => {
    return () => {
      attachments.forEach((att) => {
        URL.revokeObjectURL(att.previewUrl)
      })
    }
  }, [attachments])

  // Close menu on outside click
  useEffect(() => {
    if (!showMenu) return
    const handler = (e: MouseEvent) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(e.target as Node) &&
        menuButtonRef.current &&
        !menuButtonRef.current.contains(e.target as Node)
      ) {
        setShowMenu(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [showMenu])

  // Close menu on Escape
  useEffect(() => {
    if (!showMenu) return
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowMenu(false)
        menuButtonRef.current?.focus()
      }
    }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [showMenu])

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      if (hasText && !isLoading && !hasAttachments) {
        onSend()
      }
    }
  }

  const toggleMenu = () => setShowMenu((prev) => !prev)

  const processFiles = (files: FileList | File[], intent: AuraAttachmentIntent) => {
    setError(null)
    const newAttachments: AuraPendingAttachment[] = []
    let addedCount = 0

    for (let i = 0; i < files.length; i++) {
      const file = files[i]

      // Validation: Type
      if (!SUPPORTED_MIME_TYPES.includes(file.type)) {
        setError('Use JPG, PNG or WEBP images.')
        continue
      }

      // Validation: Size
      if (file.size > MAX_FILE_SIZE_BYTES) {
        setError('This image is larger than the 10 MB limit.')
        continue
      }

      // Validation: Total limit
      if (attachments.length + newAttachments.length >= MAX_TOTAL_ATTACHMENTS) {
        setError('You can attach up to 6 images at once.')
        break
      }

      // Validation: Intent specific limits (1 for wardrobe)
      if (intent === 'wardrobe_item' && addedCount >= 1) {
        continue // Already took one for wardrobe_item
      }

      // Validation: Duplicates
      const fileId = `${file.name}-${file.size}-${file.lastModified}`
      const isDuplicate =
        attachments.some((a) => `${a.file.name}-${a.file.size}-${a.file.lastModified}` === fileId) ||
        newAttachments.some((a) => `${a.file.name}-${a.file.size}-${a.file.lastModified}` === fileId)

      if (isDuplicate) {
        setError('This image is already attached.')
        continue
      }

      try {
        const previewUrl = URL.createObjectURL(file)
        newAttachments.push({
          id: crypto.randomUUID(),
          intent,
          file,
          fileName: file.name,
          mimeType: file.type,
          sizeBytes: file.size,
          lastModified: file.lastModified,
          previewUrl,
          status: 'selected'
        })
        addedCount++
      } catch (err) {
        setError('Aura could not read this image. Try another file.')
      }
    }

    if (newAttachments.length > 0) {
      setAttachments((prev) => [...prev, ...newAttachments])
    }

    // Clear input so same file can be selected again
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const openFilePicker = (intent: AuraAttachmentIntent) => {
    setCurrentIntent(intent)
    setShowMenu(false)
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
      fileInputRef.current.click()
    }
  }

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      processFiles(e.target.files, currentIntent)
    }
  }

  const handleRemoveAttachment = (id: string) => {
    setAttachments((prev) => {
      const removed = prev.find((a) => a.id === id)
      if (removed) {
        URL.revokeObjectURL(removed.previewUrl)
      }
      return prev.filter((a) => a.id !== id)
    })
  }

  const handleChangeIntent = (id: string, newIntent: AuraAttachmentIntent) => {
    setAttachments((prev) =>
      prev.map((a) => (a.id === id ? { ...a, intent: newIntent } : a))
    )
  }

  // --- Drag and Drop Handlers ---
  const handleDragEnter = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    dragCounter.current += 1
    if (e.dataTransfer.items && e.dataTransfer.items.length > 0) {
      const hasFiles = Array.from(e.dataTransfer.items).some(
        (item) => item.kind === 'file'
      )
      if (hasFiles) {
        setIsDragging(true)
      }
    }
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    dragCounter.current -= 1
    if (dragCounter.current === 0) {
      setIsDragging(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(false)
    dragCounter.current = 0
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      processFiles(e.dataTransfer.files, 'outfit_photo')
    }
  }

  // Shared control button styles
  const controlBtnClass =
    'flex items-center justify-center rounded-full transition-colors cursor-pointer hover:bg-white/[0.06] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CA8A04]'

  return (
    <div
      className="w-full relative"
      onDragEnter={handleDragEnter}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileInputChange}
        accept="image/jpeg,image/png,image/webp"
        multiple
        className="hidden"
        aria-hidden="true"
      />

      {/* Error Live Region */}
      <div aria-live="polite" className="sr-only">
        {error}
      </div>

      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mb-3 px-4 py-2 rounded-lg"
            style={{
              background: 'rgba(220, 38, 38, 0.08)',
              border: '1px solid rgba(220, 38, 38, 0.15)',
              color: 'rgba(252, 165, 165, 0.85)',
              fontFamily: 'var(--font-montserrat), sans-serif',
              fontSize: '0.72rem',
              fontWeight: 400,
            }}
          >
            {error}
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isDragging && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="absolute inset-0 z-50 flex flex-col items-center justify-center rounded-[1.4rem]"
            style={{
              background: 'rgba(12, 10, 9, 0.95)',
              border: '2px dashed rgba(202, 138, 4, 0.5)',
              boxShadow: '0 8px 30px rgba(0, 0, 0, 0.4)',
              backdropFilter: 'blur(8px)',
            }}
          >
            <span style={{ color: '#CA8A04' }}>
              <ImageIcon size={24} />
            </span>
            <span
              className="mt-3"
              style={{
                fontFamily: 'var(--font-montserrat), sans-serif',
                fontSize: '0.9rem',
                fontWeight: 500,
                color: '#FBFBFB',
              }}
            >
              Drop images into Aura
            </span>
            <span
              className="mt-1"
              style={{
                fontFamily: 'var(--font-montserrat), sans-serif',
                fontSize: '0.7rem',
                fontWeight: 400,
                color: 'rgba(255, 255, 255, 0.5)',
              }}
            >
              Add an outfit, wardrobe item or inspiration image.
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Previews */}
      {hasAttachments && (
        <div className="flex flex-wrap gap-3 mb-4 px-2">
          {attachments.map((att) => (
            <div
              key={att.id}
              className="relative flex items-center gap-3 p-2 pr-4 rounded-xl"
              style={{
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
              }}
            >
              <div
                className="w-12 h-12 rounded-lg bg-cover bg-center shrink-0"
                style={{ backgroundImage: `url(${att.previewUrl})` }}
              />
              <div className="flex flex-col gap-0.5">
                <span
                  className="truncate max-w-[120px]"
                  style={{
                    fontFamily: 'var(--font-montserrat), sans-serif',
                    fontSize: '0.7rem',
                    fontWeight: 500,
                    color: 'rgba(255, 255, 255, 0.85)',
                  }}
                  title={att.fileName}
                >
                  {att.fileName}
                </span>
                <span
                  style={{
                    fontFamily: 'var(--font-montserrat), sans-serif',
                    fontSize: '0.6rem',
                    fontWeight: 400,
                    color: 'rgba(255, 255, 255, 0.4)',
                  }}
                >
                  {(att.sizeBytes / (1024 * 1024)).toFixed(2)} MB
                </span>
                <select
                  value={att.intent}
                  onChange={(e) => handleChangeIntent(att.id, e.target.value as AuraAttachmentIntent)}
                  className="mt-1 bg-transparent border-none outline-none cursor-pointer"
                  style={{
                    fontFamily: 'var(--font-montserrat), sans-serif',
                    fontSize: '0.65rem',
                    fontWeight: 500,
                    color: '#CA8A04',
                    padding: 0,
                  }}
                  aria-label="Attachment intent"
                >
                  <option value="wardrobe_item" style={{ background: '#1c1917' }}>Wardrobe item</option>
                  <option value="outfit_photo" style={{ background: '#1c1917' }}>Outfit photo</option>
                  <option value="inspiration_image" style={{ background: '#1c1917' }}>Inspiration</option>
                </select>
              </div>
              <button
                type="button"
                onClick={() => handleRemoveAttachment(att.id)}
                className="absolute -top-2 -right-2 flex items-center justify-center w-6 h-6 rounded-full bg-[#1c1917] border border-white/10 hover:bg-white/10 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CA8A04]"
                aria-label={`Remove ${att.fileName}`}
              >
                <CloseIcon size={12} />
              </button>
            </div>
          ))}
        </div>
      )}

      <div
        className="flex items-end rounded-[1.4rem] p-2 transition-all duration-300"
        style={{
          background: isFocused
            ? 'rgba(255, 255, 255, 0.045)'
            : 'rgba(255, 255, 255, 0.025)',
          border: isFocused
            ? '1px solid rgba(202, 138, 4, 0.18)'
            : '1px solid rgba(255, 255, 255, 0.06)',
          boxShadow: isFocused
            ? '0 12px 40px rgba(0, 0, 0, 0.4), 0 0 50px rgba(202, 138, 4, 0.03)'
            : '0 8px 30px rgba(0, 0, 0, 0.3)',
          backdropFilter: 'blur(20px)',
        }}
      >
        {/* ── Left: Attachment ── */}
        <div className="relative shrink-0 self-end mb-1 ml-0.5">
          <button
            ref={menuButtonRef}
            type="button"
            onClick={toggleMenu}
            className={`${controlBtnClass} w-9 h-9`}
            style={{ color: showMenu ? 'rgba(202, 138, 4, 0.7)' : 'rgba(255, 255, 255, 0.35)' }}
            aria-label="Add to Aura"
            aria-expanded={showMenu}
            aria-controls="aura-attach-menu"
            title="Add to Aura"
          >
            <motion.div
              animate={{ rotate: showMenu ? 45 : 0 }}
              transition={{ duration: 0.18 }}
              style={{ display: 'flex' }}
            >
              <PlusIcon size={17} />
            </motion.div>
          </button>

          {/* Attachment popover */}
          <AnimatePresence>
            {showMenu && (
              <motion.div
                ref={menuRef}
                id="aura-attach-menu"
                role="menu"
                initial={{ opacity: 0, y: 8, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.96 }}
                transition={{ duration: 0.18 }}
                className="absolute bottom-full left-0 mb-2 w-[230px] rounded-2xl py-2 px-1 shadow-2xl z-50"
                style={{
                  background: 'rgba(20, 18, 16, 0.92)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  backdropFilter: 'blur(20px)',
                }}
              >
                {/* Enabled items */}
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => openFilePicker('wardrobe_item')}
                  className="flex items-center gap-3 px-3 py-2 rounded-xl text-left w-full hover:bg-white/[0.07] transition-colors cursor-pointer"
                >
                  <span style={{ color: '#CA8A04' }}><ShirtIcon size={15} /></span>
                  <span
                    style={{
                      fontFamily: 'var(--font-montserrat)',
                      fontSize: '0.74rem',
                      fontWeight: 400,
                      color: 'rgba(255, 255, 255, 0.8)',
                    }}
                  >
                    Add wardrobe item
                  </span>
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => openFilePicker('outfit_photo')}
                  className="flex items-center gap-3 px-3 py-2 rounded-xl text-left w-full hover:bg-white/[0.07] transition-colors cursor-pointer"
                >
                  <span style={{ color: '#CA8A04' }}><ImageIcon size={15} /></span>
                  <span
                    style={{
                      fontFamily: 'var(--font-montserrat)',
                      fontSize: '0.74rem',
                      fontWeight: 400,
                      color: 'rgba(255, 255, 255, 0.8)',
                    }}
                  >
                    Attach outfit photo
                  </span>
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => openFilePicker('inspiration_image')}
                  className="flex items-center gap-3 px-3 py-2 rounded-xl text-left w-full hover:bg-white/[0.07] transition-colors cursor-pointer"
                >
                  <span style={{ color: '#CA8A04' }}><CameraIcon size={15} /></span>
                  <span
                    style={{
                      fontFamily: 'var(--font-montserrat)',
                      fontSize: '0.74rem',
                      fontWeight: 400,
                      color: 'rgba(255, 255, 255, 0.8)',
                    }}
                  >
                    Attach inspiration image
                  </span>
                </button>

                <div className="h-px bg-white/[0.06] my-1.5 mx-2" />

                {/* Disabled items */}
                {[
                  { icon: <CompareIcon size={15} />, label: 'Compare two outfits' },
                  { icon: <PaletteIcon size={15} />, label: 'Analyse face colours' },
                  { icon: <ScanIcon size={15} />, label: 'Upload video' },
                ].map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    role="menuitem"
                    disabled
                    aria-disabled="true"
                    className="flex items-center justify-between px-3 py-2 rounded-xl text-left w-full cursor-not-allowed"
                    style={{ opacity: 0.45 }}
                  >
                    <div className="flex items-center gap-3">
                      <span style={{ color: 'rgba(255,255,255,0.4)' }}>{item.icon}</span>
                      <span
                        style={{
                          fontFamily: 'var(--font-montserrat)',
                          fontSize: '0.74rem',
                          fontWeight: 400,
                          color: 'rgba(255,255,255,0.5)',
                        }}
                      >
                        {item.label}
                      </span>
                    </div>
                    <span
                      style={{
                        fontFamily: 'var(--font-montserrat)',
                        fontSize: '0.52rem',
                        fontWeight: 500,
                        textTransform: 'uppercase',
                        color: 'rgba(255,255,255,0.3)',
                        letterSpacing: '0.06em',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      Coming later
                    </span>
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* ── Center: Textarea ── */}
        <textarea
          ref={textareaRef}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          onKeyDown={handleKeyDown}
          placeholder="Ask Aura..."
          rows={1}
          className="flex-1 min-w-0 resize-none border-none outline-none py-2.5 px-2.5"
          style={{
            background: 'transparent',
            fontFamily: 'var(--font-montserrat), sans-serif',
            fontSize: '0.86rem',
            fontWeight: 300,
            lineHeight: 1.6,
            color: 'rgba(255, 255, 255, 0.88)',
            caretColor: '#CA8A04',
            minHeight: '44px',
            maxHeight: '140px',
          }}
        />

        {/* ── Right: Action group ── */}
        <div className="flex items-center gap-0.5 shrink-0 self-end mb-1 mr-0.5">
          {/* Mic */}
          <button
            type="button"
            onClick={onOpenVoice}
            className={`${controlBtnClass} w-9 h-9`}
            style={{ color: 'rgba(255, 255, 255, 0.32)' }}
            aria-label="Start Aura Voice"
            title="Start Aura Voice"
          >
            <MicIcon size={16} />
          </button>

          {/* Video */}
          <button
            type="button"
            onClick={onOpenLive}
            className={`${controlBtnClass} w-9 h-9`}
            style={{ color: 'rgba(255, 255, 255, 0.32)' }}
            aria-label="Start Aura Live"
            title="Start Aura Live"
          >
            <VideoIcon size={16} />
          </button>

          {/* Send */}
          <motion.button
            type="button"
            onClick={onSend}
            disabled={(!hasText && !hasAttachments) || isLoading || hasAttachments}
            initial={false}
            animate={{
              opacity: hasText && !hasAttachments ? 1 : 0.3,
              scale: hasText && !hasAttachments ? 1 : 0.92,
            }}
            transition={{ duration: 0.18 }}
            className={`flex items-center justify-center w-9 h-9 rounded-full transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CA8A04] ${
              hasText && !hasAttachments ? 'cursor-pointer' : 'cursor-not-allowed'
            }`}
            style={{
              background: hasText && !hasAttachments
                ? 'linear-gradient(135deg, #CA8A04, #A16207)'
                : 'rgba(255, 255, 255, 0.04)',
              color: hasText && !hasAttachments ? '#050505' : 'rgba(255, 255, 255, 0.25)',
              boxShadow: hasText && !hasAttachments
                ? '0 4px 16px rgba(202, 138, 4, 0.2)'
                : 'none',
            }}
            aria-label="Send message"
            title="Send message"
          >
            <SendIcon size={15} />
          </motion.button>
        </div>
      </div>

      {/* Disclaimer */}
      {hasAttachments ? (
        <p
          className="text-center mt-2.5 px-4"
          style={{
            fontFamily: 'var(--font-montserrat), sans-serif',
            fontSize: '0.6rem',
            fontWeight: 400,
            color: '#CA8A04',
            letterSpacing: '0.02em',
          }}
        >
          Image analysis connection is coming next.
        </p>
      ) : (
        <p
          className="text-center mt-2.5 px-4"
          style={{
            fontFamily: 'var(--font-montserrat), sans-serif',
            fontSize: '0.6rem',
            fontWeight: 400,
            color: 'rgba(255, 255, 255, 0.22)',
            letterSpacing: '0.02em',
          }}
        >
          Aura can make mistakes. Use it as style intelligence, not absolute truth.
        </p>
      )}
    </div>
  )
}
