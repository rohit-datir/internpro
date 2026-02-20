import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from './Button'

export const HomePage = () => {
  const navigate = useNavigate()
  const [isSupported, setIsSupported] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    // Check browser support
    const supported = !!(navigator.mediaDevices && navigator.mediaDevices.getDisplayMedia)
    setIsSupported(supported)
    console.log('[v0] Browser support check:', supported)
  }, [])

  const handleStartTest = () => {
    setLoading(true)
    console.log('[v0] Starting screen test...')
    // Small delay for UX
    setTimeout(() => {
      navigate('/screen-test')
      setLoading(false)
    }, 300)
  }

  if (isSupported === null) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center p-4">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto" />
          <p className="mt-4 text-gray-600">Checking browser support...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-xl p-8 space-y-6">
          {/* Header */}
          <div className="text-center space-y-2">
            <h1 className="text-3xl font-bold text-gray-900">Screen Share Test App</h1>
            <p className="text-gray-600">Test your browser's screen sharing capabilities</p>
          </div>

          {/* Content */}
          {isSupported ? (
            <div className="space-y-4">
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <p className="text-sm text-green-700">
                  ✓ Your browser supports screen sharing via getDisplayMedia API
                </p>
              </div>
              <p className="text-gray-600 text-center">
                Click the button below to begin the screen sharing test. You will be prompted to select a display to share.
              </p>
              <Button
                onClick={handleStartTest}
                loading={loading}
                className="w-full"
              >
                Start Screen Test
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <p className="text-sm text-red-700">
                  ✗ Your browser does not support screen sharing
                </p>
              </div>
              <p className="text-gray-600 text-center text-sm">
                Screen sharing (getDisplayMedia API) is not available in your browser. Please use:
              </p>
              <ul className="text-gray-600 text-sm space-y-2">
                <li>• Google Chrome/Chromium</li>
                <li>• Microsoft Edge</li>
                <li>• Firefox (latest versions)</li>
              </ul>
            </div>
          )}

          {/* Footer */}
          <div className="text-center text-xs text-gray-500">
            <p>Your screen content will not be stored or transmitted anywhere</p>
          </div>
        </div>
      </div>
    </div>
  )
}
