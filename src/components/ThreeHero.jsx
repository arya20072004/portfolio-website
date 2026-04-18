import { useRef, useEffect } from 'react'
import * as THREE from 'three'

function ThreeHero() {
  const mountRef = useRef(null)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(
      75, window.innerWidth / window.innerHeight, 0.1, 1000
    )
    camera.position.z = 6

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    mount.appendChild(renderer.domElement)

    // Particle group
    const group = new THREE.Group()
    const colors = [0x6C63FF, 0x00D4AA]

    for (let i = 0; i < 300; i++) {
      const geo = new THREE.SphereGeometry(0.04, 6, 6)
      const mat = new THREE.MeshBasicMaterial({
        color: colors[Math.floor(Math.random() * 2)],
        transparent: true,
        opacity: 0.3 + Math.random() * 0.5,
      })
      const sphere = new THREE.Mesh(geo, mat)
      sphere.position.set(
        (Math.random() - 0.5) * 14,
        (Math.random() - 0.5) * 10,
        (Math.random() - 0.5) * 10
      )
      group.add(sphere)
    }
    scene.add(group)

    // Mouse tracking
    let mouseX = 0, mouseY = 0
    const onMouseMove = (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('mousemove', onMouseMove)

    // Animation
    let baseRotX = 0, baseRotY = 0
    let animId
    const animate = () => {
      animId = requestAnimationFrame(animate)
      baseRotX += 0.0005
      baseRotY += 0.0005
      group.rotation.x = baseRotX + mouseY * 0.15
      group.rotation.y = baseRotY + mouseX * 0.15
      renderer.render(scene, camera)
    }
    animate()

    // Resize
    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
    }
    window.addEventListener('resize', onResize)

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('resize', onResize)
      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement)
      }
      renderer.dispose()
      group.children.forEach(child => {
        child.geometry.dispose()
        child.material.dispose()
      })
    }
  }, [])

  return (
    <div
      ref={mountRef}
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
      }}
    />
  )
}

export default ThreeHero
