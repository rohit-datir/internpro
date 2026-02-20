import { useEffect, useRef } from 'react'

export const VideoPreview = ({ stream, resolution }) => {
  const videoRef = useRef(null)

  useEffect(() => {
    if (videoRef.current && stream) {
      videoRef.current.srcObject = stream
    }
  }, [stream])

  return (
    <div className="w-full space-y-4">
      <div className="bg-black rounded-lg overflow-hidden shadow-lg">
        <video
          ref={videoRef}
          autoPlay
          playsInline
          className="w-full h-auto max-h-96"
        />
      </div>

      {/* Metadata Display */}
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 space-y-2">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
          <span className="text-sm font-medium text-gray-700">Stream active</span>
        </div>

        {resolution && (
          <div className="text-sm text-gray-600">
            <strong>Resolution:</strong> {resolution.width}x{resolution.height}px
          </div>
        )}

        <div className="text-sm text-gray-600">
          <strong>Audio:</strong> Disabled
        </div>

        <div className="text-sm text-gray-600">
          <strong>Frame Rate:</strong> 30 FPS (ideal)
        </div>
      </div>
    </div>
  )
}
