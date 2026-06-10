'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowLeft, Save } from 'lucide-react'
import Link from 'next/link'
import { toast } from '@/components/ui/Toaster'

export default function NewEventPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    title: '', description: '', shortDescription: '', category: 'Networking',
    location: '', isVirtual: false, virtualLink: '', startDate: '', endDate: '',
    capacity: '', price: '0', status: 'DRAFT', isFeatured: false,
    speakerName: '', speakerBio: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target
    setForm(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await fetch('/api/events', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          capacity: form.capacity ? parseInt(form.capacity) : undefined,
          price: parseFloat(form.price),
        }),
      })
      const data = await res.json()
      if (res.ok) {
        toast('Event created successfully!', 'success')
        router.push('/admin/events')
      } else {
        toast(data.error ?? 'Failed to create event', 'error')
      }
    } catch {
      toast('Something went wrong', 'error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="flex items-center gap-4">
        <Link href="/admin/events" className="p-2 rounded-xl glass border border-white/10 text-white/60 hover:text-white transition-colors" aria-label="Back to events">
          <ArrowLeft className="w-4 h-4" />
        </Link>
        <div>
          <h1 className="font-display font-bold text-3xl text-white">Create Event</h1>
          <p className="text-white/40 text-sm mt-1">Fill in the details for the new event</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Basic info */}
        <div className="glass rounded-2xl p-7 border border-white/10 space-y-5">
          <h2 className="font-semibold text-white">Basic Information</h2>

          <div>
            <label htmlFor="title" className="block text-white/60 text-xs font-medium mb-1.5">Event Title *</label>
            <input id="title" name="title" className="input-dark" placeholder="Women in Leadership Summit 2025" value={form.title} onChange={handleChange} required />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="category" className="block text-white/60 text-xs font-medium mb-1.5">Category *</label>
              <select id="category" name="category" className="input-dark" value={form.category} onChange={handleChange}>
                {['Networking', 'Leadership', 'Business', 'Workshop', 'Marketing', 'Entrepreneurship', 'Mentorship', 'Gala'].map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="status" className="block text-white/60 text-xs font-medium mb-1.5">Status *</label>
              <select id="status" name="status" className="input-dark" value={form.status} onChange={handleChange}>
                <option value="DRAFT">Draft</option>
                <option value="PUBLISHED">Published</option>
                <option value="CANCELLED">Cancelled</option>
                <option value="COMPLETED">Completed</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="shortDescription" className="block text-white/60 text-xs font-medium mb-1.5">Short Description</label>
            <input id="shortDescription" name="shortDescription" className="input-dark" placeholder="One-line summary" value={form.shortDescription} onChange={handleChange} />
          </div>

          <div>
            <label htmlFor="description" className="block text-white/60 text-xs font-medium mb-1.5">Full Description *</label>
            <textarea id="description" name="description" className="input-dark resize-none" rows={6} placeholder="Detailed event description..." value={form.description} onChange={handleChange} required />
          </div>
        </div>

        {/* Date & Location */}
        <div className="glass rounded-2xl p-7 border border-white/10 space-y-5">
          <h2 className="font-semibold text-white">Date & Location</h2>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="startDate" className="block text-white/60 text-xs font-medium mb-1.5">Start Date & Time *</label>
              <input id="startDate" name="startDate" type="datetime-local" className="input-dark" value={form.startDate} onChange={handleChange} required />
            </div>
            <div>
              <label htmlFor="endDate" className="block text-white/60 text-xs font-medium mb-1.5">End Date & Time *</label>
              <input id="endDate" name="endDate" type="datetime-local" className="input-dark" value={form.endDate} onChange={handleChange} required />
            </div>
          </div>

          <div>
            <label htmlFor="location" className="block text-white/60 text-xs font-medium mb-1.5">Location *</label>
            <input id="location" name="location" className="input-dark" placeholder="New York, NY or Virtual" value={form.location} onChange={handleChange} required />
          </div>

          <div className="flex items-center gap-3">
            <input id="isVirtual" name="isVirtual" type="checkbox" className="accent-gold-400 w-4 h-4" checked={form.isVirtual} onChange={handleChange} />
            <label htmlFor="isVirtual" className="text-white/70 text-sm">This is a virtual event</label>
          </div>

          {form.isVirtual && (
            <div>
              <label htmlFor="virtualLink" className="block text-white/60 text-xs font-medium mb-1.5">Virtual Meeting Link</label>
              <input id="virtualLink" name="virtualLink" type="url" className="input-dark" placeholder="https://zoom.us/j/..." value={form.virtualLink} onChange={handleChange} />
            </div>
          )}
        </div>

        {/* Capacity & Pricing */}
        <div className="glass rounded-2xl p-7 border border-white/10 space-y-5">
          <h2 className="font-semibold text-white">Capacity & Pricing</h2>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="capacity" className="block text-white/60 text-xs font-medium mb-1.5">Capacity (leave blank for unlimited)</label>
              <input id="capacity" name="capacity" type="number" min="1" className="input-dark" placeholder="100" value={form.capacity} onChange={handleChange} />
            </div>
            <div>
              <label htmlFor="price" className="block text-white/60 text-xs font-medium mb-1.5">Price (0 for free)</label>
              <input id="price" name="price" type="number" min="0" step="0.01" className="input-dark" placeholder="0.00" value={form.price} onChange={handleChange} />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <input id="isFeatured" name="isFeatured" type="checkbox" className="accent-gold-400 w-4 h-4" checked={form.isFeatured} onChange={handleChange} />
            <label htmlFor="isFeatured" className="text-white/70 text-sm">Feature this event on the homepage</label>
          </div>
        </div>

        {/* Speaker */}
        <div className="glass rounded-2xl p-7 border border-white/10 space-y-5">
          <h2 className="font-semibold text-white">Speaker (Optional)</h2>
          <div>
            <label htmlFor="speakerName" className="block text-white/60 text-xs font-medium mb-1.5">Speaker Name</label>
            <input id="speakerName" name="speakerName" className="input-dark" placeholder="Dr. Jane Smith" value={form.speakerName} onChange={handleChange} />
          </div>
          <div>
            <label htmlFor="speakerBio" className="block text-white/60 text-xs font-medium mb-1.5">Speaker Bio</label>
            <textarea id="speakerBio" name="speakerBio" className="input-dark resize-none" rows={3} placeholder="Brief bio..." value={form.speakerBio} onChange={handleChange} />
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end gap-4">
          <Link href="/admin/events" className="px-6 py-2.5 rounded-full text-sm font-medium text-white/60 hover:text-white transition-colors">
            Cancel
          </Link>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center gap-2 px-7 py-2.5 rounded-full font-semibold text-purple-950 bg-gradient-to-r from-gold-400 to-gold-300 hover:shadow-glow-gold transition-all disabled:opacity-60 text-sm"
          >
            {loading ? <span className="w-4 h-4 border-2 border-purple-950 border-t-transparent rounded-full animate-spin" aria-hidden="true" /> : <Save className="w-4 h-4" aria-hidden="true" />}
            Create Event
          </button>
        </div>
      </form>
    </div>
  )
}
