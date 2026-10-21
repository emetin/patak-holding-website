'use client'
import React, { createContext, useCallback, use, useSyncExternalStore } from 'react'
import type { Theme, ThemeContextType } from './types'
import { defaultTheme, getImplicitPreference, themeLocalStorageKey } from './shared'
import { themeIsValid } from './types'

const ThemeContext = createContext<ThemeContextType>({ setTheme: () => null, theme: undefined })
const changeEvent = 'patak-theme-change'
function readTheme(): Theme {
  const value = document.documentElement.getAttribute('data-theme')
  return themeIsValid(value) ? value : defaultTheme
}
function subscribe(callback: () => void) {
  const observer = new MutationObserver(callback)
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
  window.addEventListener(changeEvent, callback)
  return () => {
    observer.disconnect()
    window.removeEventListener(changeEvent, callback)
  }
}
export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const theme = useSyncExternalStore<Theme>(subscribe, readTheme, () => defaultTheme)
  const setTheme = useCallback((value: Theme | null) => {
    if (value === null) window.localStorage.removeItem(themeLocalStorageKey)
    else window.localStorage.setItem(themeLocalStorageKey, value)
    document.documentElement.setAttribute(
      'data-theme',
      value || getImplicitPreference() || defaultTheme,
    )
    window.dispatchEvent(new Event(changeEvent))
  }, [])
  return <ThemeContext value={{ setTheme, theme }}>{children}</ThemeContext>
}
export const useTheme = (): ThemeContextType => use(ThemeContext)
