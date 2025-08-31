import { useCallback } from "react"
import { UploadCloud } from "lucide-react"

export default function UploadZone({ onFileSelected, isLoading }) {
  const handleFile = useCallback(
    (file) => {
      if (file && !isLoading) {
        onFileSelected(file)
      }
    },
    [onFileSelected, isLoading]
  )

  const handleDrop = (e) => {
    e.preventDefault()
    e.stopPropagation()
    const file = e.dataTransfer.files[0]
    handleFile(file)
  }

  const handleInputChange = (e) => {
    const file = e.target.files[0]
    handleFile(file)
  }

  return (
    <div
      onDrop={handleDrop}
      onDragOver={(e) => e.preventDefault()}
      className={`relative border-2 border-dashed rounded-2xl p-10 text-center transition 
        ${isLoading ? "opacity-50 pointer-events-none" : "hover:border-yellow-300 hover:bg-white/10 border-white/30"}
      `}
    >
      <input
        id="file-input"
        type="file"
        accept="application/pdf,image/*"
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        onChange={handleInputChange}
        disabled={isLoading}
      />
      <div className="flex flex-col items-center justify-center space-y-3 pointer-events-none">
        <UploadCloud className="w-12 h-12 text-yellow-300 animate-bounce" />
        <p className="text-lg font-medium">
          Drag & Drop your file here
        </p>
        <p className="text-sm text-white/70">
          or <span className="underline">click to browse</span>
        </p>
        <p className="text-xs text-white/50">Supports PDF & images (JPG, PNG, etc.)</p>
      </div>
    </div>
  )
}
