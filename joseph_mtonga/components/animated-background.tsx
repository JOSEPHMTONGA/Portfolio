"use client"

import { useEffect, useRef } from "react"

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  size: number
}

interface CodeStream {
  x: number
  y: number
  speed: number
  chars: string[]
  opacity: number
}

export default function AnimatedBackground({ isDark }: { isDark: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d", { alpha: true })
    if (!ctx) return

    // Set canvas size
    const setCanvasSize = () => {
      canvas.width = window.innerWidth
      canvas.height = document.documentElement.scrollHeight
    }
    setCanvasSize()
    window.addEventListener("resize", setCanvasSize)

    // Particles (star-like dots)
    const particles: Particle[] = []
    const particleCount = 50

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: Math.random() * 0.5 + 0.2,
        size: Math.random() * 2 + 1,
      })
    }

    // Code streams (Matrix-like effect)
    const codeStreams: CodeStream[] = []
    const streamCount = 15
    const codeChars = "01{}[]<>/;:ABCDEFabcdef()".split("")

    for (let i = 0; i < streamCount; i++) {
      const streamLength = Math.floor(Math.random() * 10) + 5
      codeStreams.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height - 500,
        speed: Math.random() * 1.5 + 0.5,
        chars: Array.from({ length: streamLength }, () => codeChars[Math.floor(Math.random() * codeChars.length)]),
        opacity: Math.random() * 0.15 + 0.05,
      })
    }

    let animationFrameId: number

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Draw particles
      particles.forEach((particle) => {
        ctx.beginPath()
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
        ctx.fillStyle = isDark ? "rgba(200, 200, 200, 0.3)" : "rgba(150, 150, 150, 0.25)"
        ctx.fill()

        // Update position
        particle.x += particle.vx
        particle.y += particle.vy

        // Wrap around
        if (particle.y > canvas.height) particle.y = 0
        if (particle.x > canvas.width) particle.x = 0
        if (particle.x < 0) particle.x = canvas.width
      })

      // Draw code streams
      codeStreams.forEach((stream) => {
        ctx.font = "14px monospace"
        ctx.fillStyle = isDark ? `rgba(100, 200, 255, ${stream.opacity})` : `rgba(150, 180, 220, ${stream.opacity})`

        stream.chars.forEach((char, index) => {
          const yPos = stream.y + index * 20
          if (yPos > 0 && yPos < canvas.height) {
            ctx.fillText(char, stream.x, yPos)
          }
        })

        // Update position
        stream.y += stream.speed

        // Reset when off screen
        if (stream.y - stream.chars.length * 20 > canvas.height) {
          stream.y = -stream.chars.length * 20
          stream.x = Math.random() * canvas.width
        }
      })

      animationFrameId = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener("resize", setCanvasSize)
      cancelAnimationFrame(animationFrameId)
    }
  }, [isDark])

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full pointer-events-none z-0"
      style={{ opacity: 0.6 }}
    />
  )
}
