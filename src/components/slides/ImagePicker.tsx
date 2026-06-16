"use client"

import { useEffect, useRef, useState } from "react"
import { Upload, X, Loader2 } from "lucide-react"

interface ImagePickerProps {
  onSelect: (url: string) => void
  onClose: () => void
}

export function ImagePicker({ onSelect, onClose }: ImagePickerProps) {
  const [images, setImages] = useState<string[]>([])
  const [loading, setLoading] = useState(true)
  const [uploading, setUploading] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    fetch("/api/upload-image")
      .then((r) => r.json())
      .then((d) => setImages(d.images ?? []))
      .finally(() => setLoading(false))
  }, [])

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    setUploading(true)
    try {
      const formData = new FormData()
      formData.append("file", file)
      const res = await fetch("/api/upload-image", { method: "POST", body: formData })
      const data = await res.json()
      if (data.url) {
        setImages((prev) => [data.url, ...prev])
        onSelect(data.url)
      }
    } finally {
      setUploading(false)
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{ background: "rgba(0,0,0,.6)", backdropFilter: "blur(4px)" }}
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl mx-4 rounded-[var(--radius-xl)] p-6"
        style={{ background: "var(--brand-dark)", border: "1px solid rgba(255,255,255,.1)", boxShadow: "var(--shadow)", maxHeight: "80vh", display: "flex", flexDirection: "column" }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-5">
          <p style={{ fontFamily: "var(--font-display)", fontSize: 18, color: "rgba(255,255,255,.9)" }}>
            Tria una imatge
          </p>
          <button onClick={onClose} style={{ color: "rgba(255,255,255,.4)", lineHeight: 0 }}>
            <X size={18} />
          </button>
        </div>

        <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleFile} />
        <button
          onClick={() => fileRef.current?.click()}
          disabled={uploading}
          className="w-full flex items-center justify-center gap-2 mb-5 rounded-[var(--radius)] py-3"
          style={{ border: "1px dashed rgba(255,255,255,.25)", color: "rgba(255,255,255,.6)", fontSize: 13 }}
        >
          {uploading ? <Loader2 size={15} className="animate-spin" /> : <Upload size={15} />}
          {uploading ? "Pujant…" : "Pujar imatge nova"}
        </button>

        <div className="overflow-y-auto flex-1">
          {loading ? (
            <p style={{ color: "rgba(255,255,255,.4)", fontSize: 13, textAlign: "center", padding: "20px 0" }}>Carregant galeria…</p>
          ) : images.length === 0 ? (
            <p style={{ color: "rgba(255,255,255,.4)", fontSize: 13, textAlign: "center", padding: "20px 0" }}>Encara no hi ha imatges. Puja la primera.</p>
          ) : (
            <div className="grid grid-cols-4 gap-3">
              {images.map((url) => (
                <button
                  key={url}
                  onClick={() => onSelect(url)}
                  className="rounded-[var(--radius)] overflow-hidden"
                  style={{ aspectRatio: "1", border: "1px solid rgba(255,255,255,.1)" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={url} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
