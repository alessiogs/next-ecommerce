"use client"
import { ReactNode, useRef } from "react"
import { makeStore, AppStore } from "../lib/store"
import { Provider } from "react-redux"

type StoreProviderProps = { children: ReactNode }

export default function StoreProvider({ children }: StoreProviderProps) {
  const storeRef = useRef<AppStore>(undefined)
  if (!storeRef.current) {
    storeRef.current = makeStore()
  }

  return <Provider store={storeRef.current}>{children}</Provider>
}
