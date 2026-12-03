'use client'

import { createContext, useContext, useLayoutEffect, useState, type ReactNode } from 'react'

export type ColorMode = 'light' | 'dark'

const STORAGE_KEY = 'carevia-color-mode'

const ColorModeContext = createContext<{
  colorMode: ColorMode
  setColorMode: (mode: ColorMode) => void
} | null>(null)

function applyColorMode(mode: ColorMode) {
  const root = document.documentElement
  root.classList.toggle('dark', mode === 'dark')
  root.classList.toggle('light', mode === 'light')
  root.style.colorScheme = mode
  window.localStorage.setItem(STORAGE_KEY, mode)
  document.cookie = `${STORAGE_KEY}=${mode};path=/;max-age=31536000;SameSite=Lax`
}

export function ColorModeProvider({ initialMode, children }: { initialMode: ColorMode; children: ReactNode }) {
  const [colorMode, setColorMode] = useState<ColorMode>(initialMode)
  const [settled, setSettled] = useState(false)

  useLayoutEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (saved === 'dark' || saved === 'light') setColorMode(saved)
    setSettled(true)
  }, [])

  useLayoutEffect(() => {
    if (!settled) return
    applyColorMode(colorMode)
    const frame = window.requestAnimationFrame(() => document.documentElement.classList.add('theme-ready'))
    return () => window.cancelAnimationFrame(frame)
  }, [colorMode, settled])

  return <ColorModeContext.Provider value={{ colorMode, setColorMode }}>{children}</ColorModeContext.Provider>
}

export function useColorMode() {
  const value = useContext(ColorModeContext)
  if (!value) throw new Error('CareVia color mode is missing')
  return value
}
