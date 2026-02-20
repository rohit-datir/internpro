import { useState, useCallback, useRef, useEffect } from 'react'

export const useScreenShare = () => {
  const [stream, setStream] = useState(null)
  const [error, setError] = useState(null)
  const [state, setState] = useState('idle') // idle, requesting, active, stopped, error
  const [displayType, setDisplayType] = useState(null)
  const [resolution, setResolution] = useState(null)
  const streamRef = useRef(null)
  const tracksRef = useRef([])

  // Handle track ended event
  const handleTrackEnded = useCallback(() => {
    console.log('[v0] Track ended unexpectedly')
    setStream(null)
    setState('stopped')
    setError(null)
    cleanupTracks()
  }, [])

  // Cleanup all tracks
  const cleanupTracks = useCallback(() => {
    tracksRef.current.forEach(track => {
      track.stop()
      track.removeEventListener('ended', handleTrackEnded)
    })
    tracksRef.current = []
  }, [handleTrackEnded])

  // Start screen share
  const startScreenShare = useCallback(async () => {
    console.log('[v0] Starting screen share request')
    setState('requesting')
    setError(null)

    try {
      // Check if getDisplayMedia is supported
      if (!navigator.mediaDevices || !navigator.mediaDevices.getDisplayMedia) {
        console.log('[v0] getDisplayMedia not supported')
        setState('error')
        setError('Browser unsupported')
        return
      }

      // Request screen capture
      const mediaStream = await navigator.mediaDevices.getDisplayMedia({
        video: {
          frameRate: { ideal: 30 }
        },
        audio: false
      })

      console.log('[v0] Screen share started successfully')
      streamRef.current = mediaStream
      setStream(mediaStream)
      setState('active')

      // Get video track and setup monitoring
      const videoTrack = mediaStream.getVideoTracks()[0]
      if (videoTrack) {
        tracksRef.current.push(videoTrack)

        // Get resolution from track settings
        const settings = videoTrack.getSettings()
        if (settings) {
          setResolution({
            width: settings.width,
            height: settings.height
          })
          console.log('[v0] Resolution:', settings.width, 'x', settings.height)
        }

        // Setup track ended listener
        videoTrack.addEventListener('ended', handleTrackEnded)
      }

      // Get audio track if exists
      const audioTracks = mediaStream.getAudioTracks()
      audioTracks.forEach(track => {
        tracksRef.current.push(track)
        track.addEventListener('ended', handleTrackEnded)
      })
    } catch (err) {
      console.log('[v0] Error during screen share:', err.name, err.message)
      setState('error')
      streamRef.current = null
      setStream(null)

      // Map error types
      if (err.name === 'NotAllowedError') {
        setError('Permission denied')
      } else if (err.name === 'AbortError') {
        setError('User cancelled permission')
      } else if (err.name === 'NotFoundError') {
        setError('No display sources available')
      } else if (err.name === 'NotSupportedError') {
        setError('Browser unsupported')
      } else {
        setError('Unknown error occurred')
      }
    }
  }, [handleTrackEnded])

  // Stop screen share
  const stopScreenShare = useCallback(() => {
    console.log('[v0] Stopping screen share')
    if (streamRef.current) {
      cleanupTracks()
      streamRef.current = null
      setStream(null)
      setState('stopped')
      setError(null)
      setDisplayType(null)
      setResolution(null)
    }
  }, [cleanupTracks])

  // Reset to idle state
  const reset = useCallback(() => {
    stopScreenShare()
    setState('idle')
  }, [stopScreenShare])

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (streamRef.current) {
        cleanupTracks()
        streamRef.current = null
      }
    }
  }, [cleanupTracks])

  return {
    stream,
    error,
    state,
    displayType,
    resolution,
    startScreenShare,
    stopScreenShare,
    reset
  }
}
