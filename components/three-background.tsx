"use client"

import { useEffect, useRef } from "react"

export default function ThreeBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (!canvasRef.current) return

    let THREE: any
    let scene: any, camera: any, renderer: any, particles: any

    const init = async () => {
      THREE = await import("three")

      scene = new THREE.Scene()
      camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
      camera.position.z = 50

      renderer = new THREE.WebGLRenderer({ canvas: canvasRef.current!, alpha: true, antialias: true })
      renderer.setSize(window.innerWidth, window.innerHeight)
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

      // Create particles
      const particlesGeometry = new THREE.BufferGeometry()
      const particlesCount = 2000
      const positions = new Float32Array(particlesCount * 3)

      for (let i = 0; i < particlesCount * 3; i++) {
        positions[i] = (Math.random() - 0.5) * 100
      }

      particlesGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3))

      const particlesMaterial = new THREE.PointsMaterial({
        size: 0.15,
        color: 0x6366f1,
        transparent: true,
        opacity: 0.8,
        blending: THREE.AdditiveBlending,
      })

      particles = new THREE.Points(particlesGeometry, particlesMaterial)
      scene.add(particles)

      animate()
    }

    const animate = () => {
      requestAnimationFrame(animate)

      if (particles) {
        particles.rotation.x += 0.0002
        particles.rotation.y += 0.0003
      }

      renderer.render(scene, camera)
    }

    const handleResize = () => {
      if (camera && renderer) {
        camera.aspect = window.innerWidth / window.innerHeight
        camera.updateProjectionMatrix()
        renderer.setSize(window.innerWidth, window.innerHeight)
      }
    }

    init()
    window.addEventListener("resize", handleResize)

    return () => {
      window.removeEventListener("resize", handleResize)
      if (renderer) {
        renderer.dispose()
      }
    }
  }, [])

  return <canvas ref={canvasRef} className="absolute inset-0 -z-10" />
}
