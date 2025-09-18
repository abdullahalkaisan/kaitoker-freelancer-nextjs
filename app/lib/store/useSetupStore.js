// lib/store.js
import { create } from "zustand"

export const useSetupStore = create((set, get) => ({
  isClient: 1,
}))
