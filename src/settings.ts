import { useState } from 'react'

const STORAGE_KEY = 'slowMode'

export function getSlowMode(): boolean {
  return localStorage.getItem(STORAGE_KEY) === 'true'
}

export function setSlowMode(value: boolean): void {
  localStorage.setItem(STORAGE_KEY, String(value))
}

export function useSlowMode() {
  const [slowMode, setSlowModeState] = useState<boolean>(getSlowMode)

  function toggle(value: boolean) {
    setSlowMode(value)
    setSlowModeState(value)
  }

  return [slowMode, toggle] as const
}
