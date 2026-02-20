import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useScreenShare } from '../hooks/useScreenShare'
import { Button } from './Button'
import { VideoPreview } from './VideoPreview'

export const ScreenTestPage = () => {
  const navigate = useNavigate()
  const { stream, error, state, resolution, startScreenShare, stopScreenShare, reset } = useScreenShare()

  // Auto-start screen share on mount
  useEffect(() => {
    if (state === 'idle') {
      console.log('[v0] Auto-starting screen share on mount')
      startScreenShare()
    }
  }, [])

  const handleRetry = () => {
    console.log('[v0] Retrying screen share')
    reset()
    setTimeout(() => {
      startScreenShare()
    }, 300)
  }

  const handleBackHome = () => {
    console.log('[v0] Going back to home')
    if (stream) {
      stopScreenShare()
    }
    navigate('/')
  }

  const handleStop = () => {
    console.log('[v0] User clicked stop')
    stopScreenShare()
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 p-4">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900">Screen Sharing Test</h1>
          <Button onClick={handleBackHome} variant="outline">
            Back to Home
          </Button>
        </div>

        {/* Content Sections */}
        <div className="bg-white rounded-2xl shadow-xl p-8 space-y-8">
          {/* Section 1: Request Screen (Idle/Requesting/Error State) */}
          {(state === 'idle' || state === 'requesting') && (
            <div className="text-center space-y-4">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full">
                <svg className="w-8 h-8 text-blue-600 spinner" fill="none" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" opacity="0.25" />
                  <path fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" opacity="0.75" />
                </svg>
              </div>
              <h2 className="text-xl font-semibold text-gray-900">Requesting Screen Permission</h2>
              <p className="text-gray-600">
                Please select a display or window to share from the system dialog.
              </p>
            </div>
          )}

          {/* Section 2: Live Preview (Active State) */}
          {state === 'active' && stream && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-gray-900">Screen Sharing Active</h2>
              <VideoPreview stream={stream} resolution={resolution} />
              <div className="flex gap-4">
                <Button onClick={handleStop} variant="danger" className="flex-1">
                  Stop Screen Share
                </Button>
              </div>
            </div>
          )}

          {/* Section 3: Error State */}
          {state === 'error' && (
            <div className="space-y-6 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 rounded-full">
                <svg className="w-8 h-8 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </div>
              <div>
                <h2 className="text-xl font-semibold text-gray-900 mb-2">Error Occurred</h2>
                <p className="text-red-600 font-medium text-lg">{error}</p>
              </div>
              <p className="text-gray-600 text-sm max-w-sm mx-auto">
                {error === 'User cancelled permission' && 'You cancelled the screen selection dialog. Please try again.'}
                {error === 'Permission denied' && 'Screen sharing permission was denied. Please check your browser settings.'}
                {error === 'Browser unsupported' && 'Your browser does not support screen sharing. Please use Chrome, Edge, or Firefox.'}
                {error === 'No display sources available' && 'No displays or windows available to share.'}
                {!['User cancelled permission', 'Permission denied', 'Browser unsupported', 'No display sources available'].includes(error) && 'An unexpected error occurred. Please try again.'}
              </p>
              <div className="flex gap-4 flex-col sm:flex-row justify-center">
                <Button onClick={handleRetry} variant="primary">
                  Retry Screen Test
                </Button>
                <Button onClick={handleBackHome} variant="outline">
                  Back to Home
                </Button>
              </div>
            </div>
          )}

          {/* Section 3: Stopped State */}
          {state === 'stopped' && !stream && !error && (
            <div className="space-y-6 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-yellow-100 rounded-full">
                <svg className="w-8 h-8 text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
              </div>
              <h2 className="text-xl font-semibold text-gray-900">Screen Sharing Stopped</h2>
              <p className="text-gray-600">The screen sharing session has been stopped.</p>
              <div className="flex gap-4 flex-col sm:flex-row justify-center">
                <Button onClick={handleRetry} variant="secondary">
                  Retry Screen Test
                </Button>
                <Button onClick={handleBackHome} variant="outline">
                  Back to Home
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Debug Info */}
        <div className="bg-gray-800 rounded-lg p-4 text-gray-300 text-xs font-mono space-y-1">
          <p>Status: <span className="text-blue-400">{state}</span></p>
          {error && <p>Error: <span className="text-red-400">{error}</span></p>}
          {stream && <p>Stream: <span className="text-green-400">Active ({stream.getTracks().length} tracks)</span></p>}
          {resolution && <p>Resolution: <span className="text-green-400">{resolution.width}x{resolution.height}</span></p>}
        </div>
      </div>
    </div>
  )
}
