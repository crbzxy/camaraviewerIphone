import { useState, useRef, useEffect } from 'react'
import './App.css'

function App() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const [isStreaming, setIsStreaming] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [showControls, setShowControls] = useState(true)
  const streamRef = useRef<MediaStream | null>(null)
  const timeoutRef = useRef<number | null>(null)

  // Solicitar acceso a la cámara
  const startCamera = async () => {
    try {
      setError(null)
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { 
          facingMode: 'user', // Cámara frontal
          width: { ideal: 1920 },
          height: { ideal: 1080 }
        },
        audio: false
      })
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        streamRef.current = stream
        setIsStreaming(true)
      }
    } catch (err) {
      console.error('Error al acceder a la cámara:', err)
      setError('No se pudo acceder a la cámara. Por favor, verifica los permisos.')
      setIsStreaming(false)
    }
  }

  // Detener la cámara
  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop())
      streamRef.current = null
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null
    }
    setIsStreaming(false)
  }

  // Entrar en pantalla completa
  const enterFullscreen = async () => {
    if (!containerRef.current) return

    try {
      const element = containerRef.current
      if (element.requestFullscreen) {
        await element.requestFullscreen()
      } else {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const webkitElement = element as any
        if (webkitElement.webkitRequestFullscreen) {
          await webkitElement.webkitRequestFullscreen()
        } else if (webkitElement.mozRequestFullScreen) {
          await webkitElement.mozRequestFullScreen()
        } else if (webkitElement.msRequestFullscreen) {
          await webkitElement.msRequestFullscreen()
        }
      }
      setIsFullscreen(true)
    } catch (err) {
      console.error('Error al entrar en pantalla completa:', err)
      setError('No se pudo entrar en pantalla completa.')
    }
  }

  // Salir de pantalla completa
  const exitFullscreen = async () => {
    try {
      if (document.exitFullscreen) {
        await document.exitFullscreen()
      } else {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const doc = document as any
        if (doc.webkitExitFullscreen) {
          await doc.webkitExitFullscreen()
        } else if (doc.mozCancelFullScreen) {
          await doc.mozCancelFullScreen()
        } else if (doc.msExitFullscreen) {
          await doc.msExitFullscreen()
        }
      }
      setIsFullscreen(false)
    } catch (err) {
      console.error('Error al salir de pantalla completa:', err)
    }
  }

  // Detectar cambios en el estado de pantalla completa
  useEffect(() => {
    const handleFullscreenChange = () => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const doc = document as any
      const isCurrentlyFullscreen = !!(
        document.fullscreenElement ||
        doc.webkitFullscreenElement ||
        doc.mozFullScreenElement ||
        doc.msFullscreenElement
      )
      setIsFullscreen(isCurrentlyFullscreen)
    }

    document.addEventListener('fullscreenchange', handleFullscreenChange)
    document.addEventListener('webkitfullscreenchange', handleFullscreenChange)
    document.addEventListener('mozfullscreenchange', handleFullscreenChange)
    document.addEventListener('MSFullscreenChange', handleFullscreenChange)

    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange)
      document.removeEventListener('webkitfullscreenchange', handleFullscreenChange)
      document.removeEventListener('mozfullscreenchange', handleFullscreenChange)
      document.removeEventListener('MSFullscreenChange', handleFullscreenChange)
    }
  }, [])

  // Función para reiniciar el temporizador de ocultación
  const resetHideTimer = () => {
    setShowControls(true)
    
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }
    
    timeoutRef.current = window.setTimeout(() => {
      setShowControls(false)
    }, 10000) // 10 segundos
  }

  // Manejar movimiento del mouse y toques
  useEffect(() => {
    const handleMouseMove = () => {
      resetHideTimer()
    }

    const handleTouchStart = () => {
      resetHideTimer()
    }

    const handleMouseLeave = () => {
      // Iniciar temporizador cuando el mouse sale del área
      if (timeoutRef.current) {
        window.clearTimeout(timeoutRef.current)
      }
      timeoutRef.current = window.setTimeout(() => {
        setShowControls(false)
      }, 10000)
    }

    // Agregar event listeners
    document.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('touchstart', handleTouchStart)
    document.addEventListener('mouseleave', handleMouseLeave)

    // Iniciar el temporizador inicial
    resetHideTimer()

    // Limpiar al desmontar
    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('touchstart', handleTouchStart)
      document.removeEventListener('mouseleave', handleMouseLeave)
      if (timeoutRef.current) {
        window.clearTimeout(timeoutRef.current)
      }
    }
  }, [])

  // Limpiar al desmontar
  useEffect(() => {
    return () => {
      stopCamera()
      if (timeoutRef.current) {
        window.clearTimeout(timeoutRef.current)
      }
    }
  }, [])

  return (
    <div className="app-container">
      <div ref={containerRef} className="video-container">
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className="video-element"
        />
        {!isStreaming && (
          <div className="placeholder">
            <p>Presiona "Activar Cámara" para comenzar</p>
          </div>
        )}
      </div>

      <div 
        className={`controls ${showControls ? 'controls-visible' : 'controls-hidden'}`}
        onMouseEnter={resetHideTimer}
        onMouseMove={resetHideTimer}
      >
        {error && <div className="error-message">{error}</div>}
        
        <div className="button-group">
          {!isStreaming ? (
            <button 
              onClick={() => {
                resetHideTimer()
                startCamera()
              }} 
              className="btn btn-primary"
            >
              📷 Activar Cámara
            </button>
          ) : (
            <>
              <button 
                onClick={() => {
                  resetHideTimer()
                  stopCamera()
                }} 
                className="btn btn-secondary"
              >
                ⏹️ Detener Cámara
              </button>
              {!isFullscreen ? (
                <button 
                  onClick={() => {
                    resetHideTimer()
                    enterFullscreen()
                  }} 
                  className="btn btn-primary"
                >
                  ⛶ Pantalla Completa
                </button>
              ) : (
                <button 
                  onClick={() => {
                    resetHideTimer()
                    exitFullscreen()
                  }} 
                  className="btn btn-secondary"
                >
                  ⛶ Salir de Pantalla Completa
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default App
