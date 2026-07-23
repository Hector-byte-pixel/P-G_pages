import { useState, useRef, DragEvent } from 'react'
import { Upload, X, ImagePlus, Link2, Loader2, ImageOff } from 'lucide-react'
import { uploadService } from '../../services/api'

interface ImageUploaderProps {
  images: string[]
  onChange: (images: string[]) => void
  maxImages?: number
  label?: string
}

export function ImageUploader({ images, onChange, maxImages = 5, label }: ImageUploaderProps) {
  const [uploading, setUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [error, setError] = useState('')
  const [urlInput, setUrlInput] = useState('')
  const [showUrlInput, setShowUrlInput] = useState(false)
  const [dragOver, setDragOver] = useState(false)
  const [imgErrors, setImgErrors] = useState<Record<number, boolean>>({})
  const fileInputRef = useRef<HTMLInputElement>(null)
  const imagesRef = useRef(images)
  imagesRef.current = images

  const uploadFile = async (file: File) => {
    setUploading(true)
    setUploadProgress(0)
    setError('')
    try {
      const res = await uploadService.upload(file)
      onChange([...imagesRef.current, res.data.url])
    } catch (err: any) {
      const detail = err?.response?.data?.detail
      let msg = 'Error al subir la imagen'
      if (typeof detail === 'string') {
        msg = detail
      } else if (Array.isArray(detail) && detail.length > 0) {
        msg = detail.map((d: any) => d.msg || JSON.stringify(d)).join('. ')
      } else if (err?.message) {
        msg = err.message
      }
      setError(msg)
      setTimeout(() => setError(''), 5000)
    } finally {
      setUploading(false)
      setUploadProgress(0)
    }
  }

  const handleFiles = (files: FileList | null) => {
    if (!files) return
    const remaining = maxImages - images.length
    if (remaining <= 0) return
    Array.from(files)
      .slice(0, remaining)
      .filter((f) => f.type.startsWith('image/'))
      .forEach((f) => uploadFile(f))
  }

  const handleDrop = (e: DragEvent) => {
    e.preventDefault()
    setDragOver(false)
    if (uploading) return
    handleFiles(e.dataTransfer.files)
  }

  const handleDragOver = (e: DragEvent) => {
    e.preventDefault()
    setDragOver(true)
  }

  const handleDragLeave = (e: DragEvent) => {
    e.preventDefault()
    setDragOver(false)
  }

  const handleRemove = (index: number) => {
    const updated = images.filter((_, i) => i !== index)
    const newErrors = { ...imgErrors }
    delete newErrors[index]
    // Reindex errors after removal
    const reindexed: Record<number, boolean> = {}
    Object.keys(newErrors).forEach((k) => {
      const ki = Number(k)
      if (ki > index) reindexed[ki - 1] = newErrors[ki]
      else reindexed[ki] = newErrors[ki]
    })
    setImgErrors(reindexed)
    onChange(updated)
  }

  const handleImgError = (i: number) => {
    setImgErrors((prev) => ({ ...prev, [i]: true }))
  }

  const handleImgLoad = (i: number) => {
    setImgErrors((prev) => {
      const next = { ...prev }
      delete next[i]
      return next
    })
  }

  const handleAddUrl = () => {
    const url = urlInput.trim()
    if (!url) return
    if (images.length >= maxImages) return
    onChange([...images, url])
    setUrlInput('')
    setShowUrlInput(false)
  }

  const getFilename = (url: string) => {
    try {
      return url.split('/').pop()?.substring(0, 20) || url
    } catch {
      return url.substring(0, 20)
    }
  }

  const canAddMore = images.length < maxImages && !uploading

  return (
    <div className="space-y-2">
      {label && <label className="block text-sm font-medium text-surface-700">{label}</label>}

      {images.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 mb-3">
          {images.map((url, i) => (
            <div key={i} className="relative group animate-scale-in">
              <div className="aspect-square rounded-xl overflow-hidden border-2 border-surface-200 bg-surface-100">
                {imgErrors[i] ? (
                  <div className="w-full h-full flex items-center justify-center bg-surface-100">
                    <ImageOff size={24} className="text-surface-300" />
                  </div>
                ) : (
                  <img
                    src={url}
                    alt={`Imagen ${i + 1}`}
                    className="w-full h-full object-contain bg-surface-100"
                    onError={() => handleImgError(i)}
                    onLoad={() => handleImgLoad(i)}
                  />
                )}
              </div>
              {i === 0 && images.length > 1 && (
                <span className="absolute top-1.5 left-1.5 text-[9px] bg-brand-500 text-surface-900 px-1.5 py-0.5 rounded-md font-bold shadow-sm">
                  Principal
                </span>
              )}
              <button
                type="button"
                onClick={() => handleRemove(i)}
                className="absolute top-1.5 right-1.5 p-1 bg-red-500/90 hover:bg-red-600 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-all shadow-md"
                title="Eliminar imagen"
              >
                <X size={12} />
              </button>
              <p className="text-[10px] text-surface-400 text-center mt-1 truncate px-1">{getFilename(url)}</p>
            </div>
          ))}
        </div>
      )}

      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onClick={() => canAddMore && fileInputRef.current?.click()}
        className={`relative border-2 border-dashed rounded-xl p-6 text-center transition-all duration-200 cursor-pointer ${
          dragOver
            ? 'border-brand-400 bg-brand-50/50 scale-[1.02]'
            : uploading
            ? 'border-surface-200 bg-surface-50 cursor-not-allowed'
            : canAddMore
            ? 'border-surface-300 bg-surface-50 hover:border-brand-300 hover:bg-brand-50/30'
            : 'border-surface-200 bg-surface-100 cursor-not-allowed opacity-60'
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          multiple
          onChange={(e) => handleFiles(e.target.files)}
          className="hidden"
          disabled={!canAddMore}
        />

        {uploading ? (
          <div className="space-y-3">
            <Loader2 size={24} className="text-brand-500 animate-spin mx-auto" />
            <div>
              <p className="text-sm font-medium text-surface-700 mb-2">Subiendo imagen...</p>
              <div className="w-full max-w-xs mx-auto h-2 bg-surface-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-brand-400 to-brand-500 rounded-full transition-all duration-300 animate-pulse"
                  style={{ width: `${Math.max(uploadProgress, 10)}%` }}
                />
              </div>
            </div>
          </div>
        ) : canAddMore ? (
          <div>
            <Upload size={28} className="text-surface-400 mx-auto mb-2" />
            <p className="text-sm text-surface-600 font-medium mb-1">
              Arrastra imágenes aquí o haz clic para seleccionar
            </p>
            <p className="text-xs text-surface-400">
              PNG, JPG, WEBP · Máximo {maxImages} imágenes · {images.length}/{maxImages} usadas
            </p>
          </div>
        ) : (
          <div>
            <ImagePlus size={28} className="text-surface-300 mx-auto mb-2" />
            <p className="text-sm text-surface-500 font-medium">Límite de {maxImages} imágenes alcanzado</p>
          </div>
        )}
      </div>

      {error && (
        <p className="text-red-500 text-xs text-center animate-fade-in">{error}</p>
      )}

      <div className="flex items-center gap-2">
        {!showUrlInput ? (
          <button
            type="button"
            onClick={() => setShowUrlInput(true)}
            disabled={!canAddMore}
            className="text-xs text-surface-500 hover:text-brand-600 flex items-center gap-1 transition-colors disabled:opacity-40"
          >
            <Link2 size={12} />
            Añadir por URL
          </button>
        ) : (
          <div className="flex items-center gap-2 w-full animate-scale-in">
            <input
              type="url"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              placeholder="https://ejemplo.com/imagen.jpg"
              className="input-premium flex-1 !py-1.5 !text-xs"
              onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddUrl())}
            />
            <button
              type="button"
              onClick={handleAddUrl}
              disabled={!urlInput.trim()}
              className="text-xs font-medium text-brand-600 hover:text-brand-700 disabled:text-surface-300 px-2 py-1"
            >
              Añadir
            </button>
            <button
              type="button"
              onClick={() => { setShowUrlInput(false); setUrlInput('') }}
              className="text-xs text-surface-400 hover:text-surface-600 px-1 py-1"
            >
              <X size={14} />
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
