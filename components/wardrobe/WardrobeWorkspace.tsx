'use client'

import { forwardRef, useCallback, useEffect, useRef, useState, useTransition } from 'react'
import type * as React from 'react'
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  ImageIcon,
  Loader2,
  Plus,
  Search,
  ShieldCheck,
  Trash2,
  UploadCloud,
  X,
} from 'lucide-react'
import { createWardrobeItem } from '@/app/wardrobe/actions'
import {
  WARDROBE_CATEGORIES,
  WARDROBE_COLORS,
  WARDROBE_FITS,
  WARDROBE_IMAGE_MAX_BYTES,
  WARDROBE_IMAGE_MIME_TYPES,
  WARDROBE_OCCASIONS,
  WARDROBE_SEASONS,
  WARDROBE_STATUSES,
} from '@/lib/wardrobe/constants'
import type { WardrobeItem } from '@/lib/wardrobe/types'

type WardrobeWorkspaceProps = {
  initialItems: WardrobeItem[]
  loadError: boolean
}

const CATEGORY_LABELS: Record<string, string> = {
  top: 'Top',
  bottom: 'Bottom',
  outerwear: 'Outerwear',
  footwear: 'Footwear',
  accessory: 'Accessory',
  traditional: 'Traditional',
  other: 'Other',
}

const STATUS_LABELS: Record<string, string> = {
  available: 'Available',
  laundry: 'Laundry',
  archived: 'Archived',
}

const EMPTY_FIELD_ERRORS: Record<string, string> = {}

function pretty(value: string) {
  return value
    .split('_')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ')
}

async function processImageFile(file: File): Promise<File> {
  if (!WARDROBE_IMAGE_MIME_TYPES.includes(file.type as (typeof WARDROBE_IMAGE_MIME_TYPES)[number])) {
    throw new Error('Use a JPG, PNG or WEBP image.')
  }

  if (file.size > WARDROBE_IMAGE_MAX_BYTES) {
    throw new Error('Use an image under 10 MB.')
  }

  const bitmap = await createImageBitmap(file)
  const longEdge = Math.max(bitmap.width, bitmap.height)
  const scale = Math.min(1, 1600 / longEdge)
  const width = Math.max(1, Math.round(bitmap.width * scale))
  const height = Math.max(1, Math.round(bitmap.height * scale))
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height

  const context = canvas.getContext('2d')
  if (!context) {
    bitmap.close()
    throw new Error('Could not prepare this image. Try another photo.')
  }

  context.drawImage(bitmap, 0, 0, width, height)
  bitmap.close()

  const blob = await new Promise<Blob | null>((resolve) => {
    canvas.toBlob(resolve, 'image/webp', 0.82)
  })

  if (!blob) {
    throw new Error('Could not convert this image safely. Try another photo.')
  }

  return new File([blob], 'wardrobe-item.webp', {
    type: 'image/webp',
    lastModified: Date.now(),
  })
}

export default function WardrobeWorkspace({ initialItems, loadError }: WardrobeWorkspaceProps) {
  const [items, setItems] = useState(initialItems)
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')

  const availableCount = items.filter((item) => item.status === 'available').length
  const laundryCount = items.filter((item) => item.status === 'laundry').length
  const readyCount = items.filter((item) => item.readyForAura).length

  const needle = query.trim().toLowerCase()
  const filteredItems = items.filter((item) => {
    const matchesSearch =
      !needle ||
      item.name.toLowerCase().includes(needle) ||
      item.primaryColor.toLowerCase().includes(needle) ||
      item.secondaryColors.some((color) => color.toLowerCase().includes(needle))

    const matchesCategory = categoryFilter === 'all' || item.category === categoryFilter
    const matchesStatus = statusFilter === 'all' || item.status === statusFilter

    return matchesSearch && matchesCategory && matchesStatus
  })

  const hasFilters = Boolean(query.trim()) || categoryFilter !== 'all' || statusFilter !== 'all'

  function handleCreated(item: WardrobeItem) {
    setItems((current) => {
      if (current.some((existing) => existing.id === item.id)) return current
      return [item, ...current]
    })
  }

  function clearFilters() {
    setQuery('')
    setCategoryFilter('all')
    setStatusFilter('all')
  }

  return (
    <>
      <section className="mb-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="eyebrow mb-3">Private Wardrobe Memory</p>
          <h1 className="headline champagne-text mb-4">Wardrobe Bootstrap</h1>
          <p className="max-w-xl text-sm leading-7 text-[color:var(--text-soft)]">
            Add the clothes you actually own, confirm the essential details, and give Aura reliable
            wardrobe evidence without automated guesses.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsDrawerOpen(true)}
          className="glass-button min-h-12 gap-2 px-5 py-3"
        >
          <Plus aria-hidden="true" size={17} />
          Add Item
        </button>
      </section>

      <section className="mb-6 grid gap-3 sm:grid-cols-3">
        <Metric label="Saved items" value={items.length.toString()} />
        <Metric label="Available now" value={availableCount.toString()} />
        <Metric label="Ready for Aura" value={readyCount.toString()} detail={`${laundryCount} in laundry`} />
      </section>

      {loadError ? (
        <StatePanel
          icon={<AlertCircle aria-hidden="true" size={22} />}
          title="Wardrobe could not load"
          body="Your saved items were not changed. Refresh or try again in a moment."
        />
      ) : (
        <>
          <section className="mb-6 rounded-[1.35rem] border border-[color:var(--stroke-soft)] bg-white/[0.035] p-3">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
              <div className="relative min-w-0 flex-1">
                <Search
                  aria-hidden="true"
                  size={17}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[color:var(--text-faint)]"
                />
                <label htmlFor="wardrobe-search" className="sr-only">
                  Search wardrobe by name or colour
                </label>
                <input
                  id="wardrobe-search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === 'Escape') setQuery('')
                  }}
                  placeholder="Search by item or colour"
                  className="min-h-11 w-full rounded-xl border border-[color:var(--stroke-soft)] bg-black/20 py-2 pl-10 pr-3 text-sm text-[color:var(--fitora-pearl)] outline-none transition focus-visible:border-[color:var(--stroke-gold)] focus-visible:ring-2 focus-visible:ring-[rgba(191,160,106,0.25)]"
                />
              </div>

              <FilterSelect
                label="Category"
                value={categoryFilter}
                onChange={setCategoryFilter}
                options={['all', ...WARDROBE_CATEGORIES]}
                labelFor={(value) => (value === 'all' ? 'All categories' : CATEGORY_LABELS[value])}
              />
              <FilterSelect
                label="Status"
                value={statusFilter}
                onChange={setStatusFilter}
                options={['all', ...WARDROBE_STATUSES.filter((status) => status !== 'archived')]}
                labelFor={(value) => (value === 'all' ? 'All statuses' : STATUS_LABELS[value])}
              />

              {hasFilters ? (
                <button type="button" onClick={clearFilters} className="ghost-button min-h-11 px-4 py-2">
                  Clear filters
                </button>
              ) : null}
            </div>
          </section>

          {items.length === 0 ? (
            <EmptyWardrobe onAdd={() => setIsDrawerOpen(true)} />
          ) : filteredItems.length === 0 ? (
            <StatePanel
              icon={<Search aria-hidden="true" size={22} />}
              title="No matching items"
              body="Your wardrobe is still here. Clear filters or search a different colour or name."
              actionLabel="Clear filters"
              onAction={clearFilters}
            />
          ) : (
            <section aria-label="Wardrobe items" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {filteredItems.map((item) => (
                <WardrobeCard key={item.id} item={item} />
              ))}
            </section>
          )}
        </>
      )}

      <AddItemDrawer
        open={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        onCreated={handleCreated}
      />
    </>
  )
}

function Metric({ label, value, detail }: { label: string; value: string; detail?: string }) {
  return (
    <div className="luxury-card rounded-[1.15rem] px-5 py-4">
      <p className="text-[0.62rem] font-bold uppercase tracking-[0.16em] text-[color:var(--fitora-champagne)]">
        {label}
      </p>
      <p className="editorial-title mt-1 text-3xl font-semibold text-[color:var(--fitora-pearl)]">{value}</p>
      {detail ? <p className="mt-1 text-xs text-[color:var(--text-muted)]">{detail}</p> : null}
    </div>
  )
}

function FilterSelect({
  label,
  value,
  onChange,
  options,
  labelFor,
}: {
  label: string
  value: string
  onChange: (value: string) => void
  options: readonly string[]
  labelFor: (value: string) => string
}) {
  return (
    <label className="relative min-w-[11rem]">
      <span className="sr-only">{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="min-h-11 w-full appearance-none rounded-xl border border-[color:var(--stroke-soft)] bg-black/20 py-2 pl-3 pr-9 text-sm text-[color:var(--fitora-pearl)] outline-none transition focus-visible:border-[color:var(--stroke-gold)] focus-visible:ring-2 focus-visible:ring-[rgba(191,160,106,0.25)]"
      >
        {options.map((option) => (
          <option key={option} value={option} className="bg-[#14161b]">
            {labelFor(option)}
          </option>
        ))}
      </select>
      <ChevronDown
        aria-hidden="true"
        size={16}
        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[color:var(--text-muted)]"
      />
    </label>
  )
}

function EmptyWardrobe({ onAdd }: { onAdd: () => void }) {
  return (
    <section className="glass-panel flex min-h-[24rem] flex-col items-center justify-center px-6 py-12 text-center">
      <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-[rgba(191,160,106,0.24)] bg-[rgba(191,160,106,0.08)]">
        <ShieldCheck aria-hidden="true" size={26} className="text-[color:var(--fitora-aged-gold)]" />
      </div>
      <h2 className="editorial-title max-w-md text-3xl font-medium leading-tight text-[color:var(--fitora-pearl)]">
        Start with one piece you actually wear.
      </h2>
      <p className="mt-3 max-w-md text-sm leading-7 text-[color:var(--text-muted)]">
        Add a name, category, and colour. A photo is optional. Nothing is treated as AI-classified.
      </p>
      <button type="button" onClick={onAdd} className="glass-button mt-7 min-h-12 gap-2 px-5 py-3">
        <Plus aria-hidden="true" size={17} />
        Add your first item
      </button>
    </section>
  )
}

function StatePanel({
  icon,
  title,
  body,
  actionLabel,
  onAction,
}: {
  icon: React.ReactNode
  title: string
  body: string
  actionLabel?: string
  onAction?: () => void
}) {
  return (
    <section className="glass-panel flex min-h-[18rem] flex-col items-center justify-center px-6 py-10 text-center">
      <div className="mb-4 text-[color:var(--fitora-aged-gold)]">{icon}</div>
      <h2 className="editorial-title text-2xl font-medium text-[color:var(--fitora-pearl)]">{title}</h2>
      <p className="mt-2 max-w-md text-sm leading-7 text-[color:var(--text-muted)]">{body}</p>
      {actionLabel && onAction ? (
        <button type="button" onClick={onAction} className="ghost-button mt-5 min-h-11 px-4 py-2">
          {actionLabel}
        </button>
      ) : null}
    </section>
  )
}

function WardrobeCard({ item }: { item: WardrobeItem }) {
  return (
    <article className="luxury-card flex min-h-[25rem] flex-col overflow-hidden rounded-[1.15rem]">
      <div className="relative aspect-[4/5] bg-white/[0.035]">
        {item.imageUrl ? (
          <img
            src={item.imageUrl}
            alt={`${item.name}, ${CATEGORY_LABELS[item.category]}, ${item.primaryColor}`}
            className="absolute inset-0 h-full w-full object-cover"
            loading="lazy"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-[color:var(--text-faint)]">
            <ImageIcon aria-hidden="true" size={28} />
            <span className="text-xs">No photo</span>
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-3 flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="truncate text-base font-semibold text-[color:var(--fitora-pearl)]" title={item.name}>
              {item.name}
            </h3>
            <p className="mt-1 text-xs capitalize text-[color:var(--text-muted)]">
              {CATEGORY_LABELS[item.category]} / {item.primaryColor}
            </p>
          </div>
          <span className="shrink-0 rounded-full border border-[rgba(191,160,106,0.24)] bg-[rgba(191,160,106,0.08)] px-2 py-1 text-[0.62rem] font-bold uppercase tracking-[0.08em] text-[color:var(--fitora-champagne)]">
            {STATUS_LABELS[item.status]}
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {item.fit ? <Chip>{pretty(item.fit)}</Chip> : null}
          {item.seasons.slice(0, 2).map((season) => (
            <Chip key={season}>{pretty(season)}</Chip>
          ))}
          {item.occasions.slice(0, 2).map((occasion) => (
            <Chip key={occasion}>{pretty(occasion)}</Chip>
          ))}
        </div>

        <div className="mt-auto border-t border-[color:var(--stroke-soft)] pt-4">
          <div className="flex items-center gap-2 text-xs text-[color:var(--text-soft)]">
            <CheckCircle2
              aria-hidden="true"
              size={15}
              className={item.readyForAura ? 'text-[color:var(--fitora-aged-gold)]' : 'text-[color:var(--text-faint)]'}
            />
            <span>{item.readyForAura ? 'Ready for Aura' : 'Needs confirmation'}</span>
          </div>
        </div>
      </div>
    </article>
  )
}

function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full border border-[color:var(--stroke-soft)] bg-white/[0.035] px-2.5 py-1 text-[0.68rem] text-[color:var(--text-muted)]">
      {children}
    </span>
  )
}

function AddItemDrawer({
  open,
  onClose,
  onCreated,
}: {
  open: boolean
  onClose: () => void
  onCreated: (item: WardrobeItem) => void
}) {
  const drawerRef = useRef<HTMLDivElement>(null)
  const nameRef = useRef<HTMLInputElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const previousActiveRef = useRef<HTMLElement | null>(null)
  const [isPending, startTransition] = useTransition()
  const [fieldErrors, setFieldErrors] = useState(EMPTY_FIELD_ERRORS)
  const [formError, setFormError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const [saveMode, setSaveMode] = useState<'close' | 'another'>('close')
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [imageError, setImageError] = useState<string | null>(null)
  const [isDragActive, setIsDragActive] = useState(false)
  const [isDirty, setIsDirty] = useState(false)
  const dragDepthRef = useRef(0)

  const requestClose = useCallback(() => {
    if (isDirty && !window.confirm('Discard this unsaved wardrobe item?')) return
    onClose()
  }, [isDirty, onClose])

  useEffect(() => {
    if (!open) return
    previousActiveRef.current = document.activeElement as HTMLElement | null
    const timer = window.setTimeout(() => nameRef.current?.focus(), 50)
    return () => window.clearTimeout(timer)
  }, [open])

  useEffect(() => {
    if (open) return
    previousActiveRef.current?.focus()
  }, [open])

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl)
    }
  }, [previewUrl])

  useEffect(() => {
    if (!open) return

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault()
        requestClose()
        return
      }

      if (event.key !== 'Tab' || !drawerRef.current) return
      const focusable = Array.from(
        drawerRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled])'
        )
      )
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (!first || !last) return

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [open, requestClose])

  async function setImage(file: File) {
    setImageError(null)
    try {
      const processed = await processImageFile(file)
      if (previewUrl) URL.revokeObjectURL(previewUrl)
      setImageFile(processed)
      setPreviewUrl(URL.createObjectURL(processed))
      setIsDirty(true)
      setFieldErrors((current) => ({ ...current, image: '' }))
    } catch (error) {
      setImageError(error instanceof Error ? error.message : 'Could not prepare this image.')
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = ''
    }
  }

  function removeImage() {
    if (previewUrl) URL.revokeObjectURL(previewUrl)
    setPreviewUrl(null)
    setImageFile(null)
    setImageError(null)
    setIsDirty(true)
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  function resetForm(form: HTMLFormElement) {
    form.reset()
    removeImage()
    setFieldErrors(EMPTY_FIELD_ERRORS)
    setFormError(null)
    setIsDirty(false)
  }

  function focusFirstError(errors: Record<string, string>) {
    const firstKey = Object.keys(errors).find((key) => errors[key])
    if (!firstKey) return
    const field = drawerRef.current?.querySelector<HTMLElement>(`[name="${firstKey}"]`)
    field?.focus()
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (isPending) return

    const form = event.currentTarget
    const submitter = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null
    const requestedMode = submitter?.dataset.saveMode === 'another' ? 'another' : 'close'
    const formData = new FormData(form)
    if (imageFile) formData.set('image', imageFile)
    else formData.delete('image')

    setSaveMode(requestedMode)
    setFormError(null)
    setSuccess(null)
    setFieldErrors(EMPTY_FIELD_ERRORS)

    startTransition(async () => {
      const result = await createWardrobeItem(formData)
      if (!result.ok) {
        const errors = result.fieldErrors ?? EMPTY_FIELD_ERRORS
        setFieldErrors(errors)
        setFormError(result.formError ?? null)
        window.setTimeout(() => focusFirstError(errors), 0)
        return
      }

      if (result.item) onCreated(result.item)

      if (result.imageUploadWarning) {
        setFormError(result.imageUploadWarning)
      } else {
        setSuccess('Item saved.')
      }

      if (requestedMode === 'another') {
        resetForm(form)
        nameRef.current?.focus()
      } else if (!result.imageUploadWarning) {
        resetForm(form)
        onClose()
      }
    })
  }

  if (!open) return null

  const describedBy = [formError ? 'wardrobe-form-error' : null, success ? 'wardrobe-form-success' : null]
    .filter(Boolean)
    .join(' ')

  return (
    <div className="fixed inset-0 z-50">
      <button
        type="button"
        className="absolute inset-0 h-full w-full cursor-default bg-black/65 backdrop-blur-sm"
        aria-label="Close add item drawer"
        onClick={requestClose}
      />
      <div
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="add-wardrobe-title"
        aria-describedby={describedBy || undefined}
        className="absolute right-0 top-0 flex h-full w-full max-w-[34rem] flex-col border-l border-[color:var(--stroke-soft)] bg-[#0b0c0f] shadow-2xl sm:w-[min(34rem,calc(100vw-2rem))]"
      >
        <div className="flex items-center justify-between border-b border-[color:var(--stroke-soft)] px-5 py-4">
          <div>
            <p className="eyebrow mb-1">User-confirmed item</p>
            <h2 id="add-wardrobe-title" className="editorial-title text-2xl font-medium text-[color:var(--fitora-pearl)]">
              Add Wardrobe Item
            </h2>
          </div>
          <button
            type="button"
            onClick={requestClose}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[color:var(--stroke-soft)] text-[color:var(--text-muted)] transition hover:bg-white/[0.06] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--fitora-aged-gold)]"
            aria-label="Close drawer"
          >
            <X aria-hidden="true" size={18} />
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          onChange={() => setIsDirty(true)}
          className="flex min-h-0 flex-1 flex-col"
        >
          <div className="flex-1 overflow-y-auto px-5 py-5">
            <div aria-live="polite" className="sr-only">
              {success || formError || imageError}
            </div>

            {formError ? (
              <InlineNotice id="wardrobe-form-error" tone="error" message={formError} />
            ) : null}
            {success ? (
              <InlineNotice id="wardrobe-form-success" tone="success" message={success} />
            ) : null}

            <ImageDropZone
              previewUrl={previewUrl}
              fileInputRef={fileInputRef}
              imageError={imageError || fieldErrors.image}
              isDragActive={isDragActive}
              onRemove={removeImage}
              onPick={(file) => void setImage(file)}
              onDragEnter={(event) => {
                event.preventDefault()
                dragDepthRef.current += 1
                setIsDragActive(true)
              }}
              onDragOver={(event) => event.preventDefault()}
              onDragLeave={(event) => {
                event.preventDefault()
                dragDepthRef.current -= 1
                if (dragDepthRef.current <= 0) setIsDragActive(false)
              }}
              onDrop={(event) => {
                event.preventDefault()
                dragDepthRef.current = 0
                setIsDragActive(false)
                const file = event.dataTransfer.files?.[0]
                if (file) void setImage(file)
              }}
            />

            <div className="mt-6 grid gap-4">
              <TextField
                ref={nameRef}
                label="Item name"
                name="name"
                placeholder="Black Oversized Tee"
                error={fieldErrors.name}
                required
              />

              <div className="grid gap-4 sm:grid-cols-2">
                <SelectField
                  label="Category"
                  name="category"
                  error={fieldErrors.category}
                  required
                  options={WARDROBE_CATEGORIES.map((category) => ({
                    value: category,
                    label: CATEGORY_LABELS[category],
                  }))}
                />
                <SelectField
                  label="Primary colour"
                  name="primaryColor"
                  error={fieldErrors.primaryColor}
                  required
                  options={WARDROBE_COLORS.map((color) => ({ value: color, label: pretty(color) }))}
                />
              </div>

              <SelectField
                label="Fit"
                name="fit"
                error={fieldErrors.fit}
                includeBlank
                options={WARDROBE_FITS.map((fit) => ({ value: fit, label: pretty(fit) }))}
              />

              <SelectField
                label="Availability"
                name="status"
                error={fieldErrors.status}
                defaultValue="available"
                options={WARDROBE_STATUSES.filter((status) => status !== 'archived').map((status) => ({
                  value: status,
                  label: STATUS_LABELS[status],
                }))}
              />

              <CheckboxGroup
                legend="Secondary colours"
                name="secondaryColors"
                options={WARDROBE_COLORS.map((color) => ({ value: color, label: pretty(color) }))}
                error={fieldErrors.secondaryColors}
              />

              <CheckboxGroup
                legend="Seasons"
                name="seasons"
                options={WARDROBE_SEASONS.map((season) => ({ value: season, label: pretty(season) }))}
                error={fieldErrors.seasons}
              />

              <CheckboxGroup
                legend="Occasions"
                name="occasions"
                options={WARDROBE_OCCASIONS.map((occasion) => ({
                  value: occasion,
                  label: pretty(occasion),
                }))}
                error={fieldErrors.occasions}
              />

              <label className="grid gap-2">
                <span className="text-sm font-semibold text-[color:var(--fitora-pearl)]">Notes</span>
                <textarea
                  name="notes"
                  rows={4}
                  maxLength={500}
                  aria-invalid={Boolean(fieldErrors.notes)}
                  aria-describedby={fieldErrors.notes ? 'notes-error' : undefined}
                  className="resize-none rounded-xl border border-[color:var(--stroke-soft)] bg-white/[0.035] px-3 py-3 text-sm text-[color:var(--fitora-pearl)] outline-none transition placeholder:text-[color:var(--text-faint)] focus-visible:border-[color:var(--stroke-gold)] focus-visible:ring-2 focus-visible:ring-[rgba(191,160,106,0.25)]"
                  placeholder="Optional: comfort, styling notes, or reminders."
                />
                {fieldErrors.notes ? <FieldError id="notes-error" message={fieldErrors.notes} /> : null}
              </label>
            </div>
          </div>

          <div className="border-t border-[color:var(--stroke-soft)] bg-[#0b0c0f] px-5 py-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
            <div className="flex flex-col gap-3 sm:flex-row">
              <button
                type="submit"
                disabled={isPending}
                data-save-mode="close"
                onClick={() => setSaveMode('close')}
                className="glass-button min-h-12 flex-1 gap-2 px-4 py-3 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isPending && saveMode === 'close' ? <Loader2 aria-hidden="true" size={16} className="animate-spin" /> : null}
                Save Item
              </button>
              <button
                type="submit"
                disabled={isPending}
                data-save-mode="another"
                onClick={() => setSaveMode('another')}
                className="ghost-button min-h-12 flex-1 gap-2 px-4 py-3 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isPending && saveMode === 'another' ? <Loader2 aria-hidden="true" size={16} className="animate-spin" /> : null}
                Save & Add Another
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}

function InlineNotice({ id, tone, message }: { id: string; tone: 'success' | 'error'; message: string }) {
  const Icon = tone === 'success' ? CheckCircle2 : AlertCircle
  return (
    <div
      id={id}
      className={`mb-4 flex items-start gap-3 rounded-xl border px-4 py-3 text-sm ${
        tone === 'success'
          ? 'border-[rgba(34,197,94,0.22)] bg-[rgba(34,197,94,0.08)] text-[rgba(187,247,208,0.92)]'
          : 'border-[rgba(248,113,113,0.22)] bg-[rgba(248,113,113,0.08)] text-[rgba(254,202,202,0.92)]'
      }`}
    >
      <Icon aria-hidden="true" size={16} className="mt-0.5 shrink-0" />
      <span>{message}</span>
    </div>
  )
}

function ImageDropZone({
  previewUrl,
  fileInputRef,
  imageError,
  isDragActive,
  onRemove,
  onPick,
  onDragEnter,
  onDragOver,
  onDragLeave,
  onDrop,
}: {
  previewUrl: string | null
  fileInputRef: React.RefObject<HTMLInputElement | null>
  imageError?: string
  isDragActive: boolean
  onRemove: () => void
  onPick: (file: File) => void
  onDragEnter: (event: React.DragEvent<HTMLDivElement>) => void
  onDragOver: (event: React.DragEvent<HTMLDivElement>) => void
  onDragLeave: (event: React.DragEvent<HTMLDivElement>) => void
  onDrop: (event: React.DragEvent<HTMLDivElement>) => void
}) {
  return (
    <div className="grid gap-2">
      <span className="text-sm font-semibold text-[color:var(--fitora-pearl)]">Garment photo</span>
      <div
        onDragEnter={onDragEnter}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
        className={`relative flex min-h-52 items-center justify-center overflow-hidden rounded-[1.15rem] border border-dashed transition ${
          isDragActive
            ? 'border-[color:var(--fitora-aged-gold)] bg-[rgba(191,160,106,0.12)]'
            : 'border-[rgba(191,160,106,0.28)] bg-white/[0.035]'
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          name="image"
          accept="image/jpeg,image/png,image/webp"
          className="sr-only"
          aria-describedby={imageError ? 'image-error' : undefined}
          aria-invalid={Boolean(imageError)}
          onChange={(event) => {
            const file = event.target.files?.[0]
            if (file) onPick(file)
          }}
        />

        {previewUrl ? (
          <>
            <img src={previewUrl} alt="Selected garment preview" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute right-3 top-3 flex gap-2">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="flex h-11 w-11 items-center justify-center rounded-full bg-black/70 text-white backdrop-blur focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--fitora-aged-gold)]"
                aria-label="Replace image"
                title="Replace image"
              >
                <UploadCloud aria-hidden="true" size={17} />
              </button>
              <button
                type="button"
                onClick={onRemove}
                className="flex h-11 w-11 items-center justify-center rounded-full bg-black/70 text-white backdrop-blur focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--fitora-aged-gold)]"
                aria-label="Remove image"
                title="Remove image"
              >
                <Trash2 aria-hidden="true" size={17} />
              </button>
            </div>
          </>
        ) : (
          <div className="px-6 py-8 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-[rgba(191,160,106,0.2)] bg-[rgba(191,160,106,0.08)] text-[color:var(--fitora-aged-gold)]">
              <UploadCloud aria-hidden="true" size={24} />
            </div>
            <button type="button" onClick={() => fileInputRef.current?.click()} className="ghost-button min-h-11 px-4 py-2">
              Choose image
            </button>
            <p className="mt-3 text-xs leading-5 text-[color:var(--text-muted)]">
              Or drop a JPG, PNG or WEBP here. The browser re-encodes it before upload.
            </p>
          </div>
        )}
      </div>
      {imageError ? <FieldError id="image-error" message={imageError} /> : null}
    </div>
  )
}

const TextField = forwardRef<HTMLInputElement, {
  label: string
  name: string
  placeholder?: string
  error?: string
  required?: boolean
}>(function TextField({
  label,
  name,
  placeholder,
  error,
  required,
}, ref) {
  return (
    <label className="grid gap-2">
      <span className="text-sm font-semibold text-[color:var(--fitora-pearl)]">{label}</span>
      <input
        ref={ref}
        name={name}
        required={required}
        maxLength={80}
        placeholder={placeholder}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
        className="min-h-12 rounded-xl border border-[color:var(--stroke-soft)] bg-white/[0.035] px-3 text-sm text-[color:var(--fitora-pearl)] outline-none transition placeholder:text-[color:var(--text-faint)] focus-visible:border-[color:var(--stroke-gold)] focus-visible:ring-2 focus-visible:ring-[rgba(191,160,106,0.25)]"
      />
      {error ? <FieldError id={`${name}-error`} message={error} /> : null}
    </label>
  )
})

function SelectField({
  label,
  name,
  options,
  error,
  required,
  includeBlank,
  defaultValue,
}: {
  label: string
  name: string
  options: Array<{ value: string; label: string }>
  error?: string
  required?: boolean
  includeBlank?: boolean
  defaultValue?: string
}) {
  return (
    <label className="grid gap-2">
      <span className="text-sm font-semibold text-[color:var(--fitora-pearl)]">{label}</span>
      <select
        name={name}
        required={required}
        defaultValue={defaultValue ?? ''}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
        className="min-h-12 rounded-xl border border-[color:var(--stroke-soft)] bg-white/[0.035] px-3 text-sm text-[color:var(--fitora-pearl)] outline-none transition focus-visible:border-[color:var(--stroke-gold)] focus-visible:ring-2 focus-visible:ring-[rgba(191,160,106,0.25)]"
      >
        {includeBlank || required ? (
          <option value="" className="bg-[#14161b]">
            {required ? 'Choose one' : 'Not specified'}
          </option>
        ) : null}
        {options.map((option) => (
          <option key={option.value} value={option.value} className="bg-[#14161b]">
            {option.label}
          </option>
        ))}
      </select>
      {error ? <FieldError id={`${name}-error`} message={error} /> : null}
    </label>
  )
}

function CheckboxGroup({
  legend,
  name,
  options,
  error,
}: {
  legend: string
  name: string
  options: Array<{ value: string; label: string }>
  error?: string
}) {
  return (
    <fieldset className="grid gap-2">
      <legend className="text-sm font-semibold text-[color:var(--fitora-pearl)]">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <label
            key={option.value}
            className="min-h-11 cursor-pointer rounded-full border border-[color:var(--stroke-soft)] bg-white/[0.035] px-3 py-2 text-xs text-[color:var(--text-muted)] transition has-[:checked]:border-[rgba(191,160,106,0.42)] has-[:checked]:bg-[rgba(191,160,106,0.12)] has-[:checked]:text-[color:var(--fitora-champagne)]"
          >
            <input type="checkbox" name={name} value={option.value} className="sr-only" />
            {option.label}
          </label>
        ))}
      </div>
      {error ? <FieldError id={`${name}-error`} message={error} /> : null}
    </fieldset>
  )
}

function FieldError({ id, message }: { id: string; message: string }) {
  return (
    <p id={id} className="text-xs text-[rgba(254,202,202,0.92)]">
      {message}
    </p>
  )
}
