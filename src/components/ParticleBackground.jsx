import { useCallback, useMemo } from 'react'
import Particles from 'react-tsparticles'
import { loadSlim } from 'tsparticles-slim'
import { useTheme } from '../context/ThemeContext'

function ParticleBackground() {
  const { theme } = useTheme()

  const particlesInit = useCallback(async (engine) => {
    await loadSlim(engine)
  }, [])

  const options = useMemo(() => ({
    fullScreen: { enable: false },
    fpsLimit: 60,
    particles: {
      number: {
        value: 60,
        density: { enable: true, area: 800 },
      },
      color: {
        value: theme === 'dark' ? '#00d4ff' : '#0066cc',
      },
      links: {
        enable: true,
        color: theme === 'dark' ? '#00d4ff' : '#0066cc',
        distance: 150,
        opacity: 0.15,
        width: 1,
      },
      move: {
        enable: true,
        speed: 0.8,
        direction: 'none',
        outModes: { default: 'bounce' },
      },
      size: {
        value: { min: 1, max: 3 },
      },
      opacity: {
        value: 0.3,
      },
    },
    interactivity: {
      events: {
        onHover: {
          enable: true,
          mode: 'grab',
        },
      },
      modes: {
        grab: {
          distance: 140,
          links: {
            opacity: 0.4,
          },
        },
      },
    },
    detectRetina: true,
  }), [theme])

  return (
    <Particles
      id="tsparticles"
      init={particlesInit}
      options={options}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        pointerEvents: 'auto',
      }}
    />
  )
}

export default ParticleBackground
