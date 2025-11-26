// src/data/store.js
import { create } from 'zustand'

export const useVS = create((set, get) => ({
  files: [],
  openTabs: [],
  activePath: null,

  setFiles: (files) => set({ files }),

  openFile: (path) => {
    const { files, openTabs } = get()
    const f = files.find(x => x.path === path)
    if (!f) return
    if (!openTabs.find(t => t.path === path)) {
      openTabs.push({ path, kind: f.kind })
    }
    set({ openTabs: [...openTabs], activePath: path })
  },

  openSpecial: (path) => {
    const { openTabs } = get()
    if (!openTabs.find(t => t.path === path)) {
      openTabs.push({ path, kind: 'special' })
    }
    set({ openTabs: [...openTabs], activePath: path })
  },

  cycleTab: (direction = 1) => {
    const { openTabs, activePath } = get()
    if (!openTabs.length) return

    const idx = openTabs.findIndex(t => t.path === activePath)
    const nextIndex =
      idx === -1
        ? 0
        : (idx + direction + openTabs.length) % openTabs.length

    set({ activePath: openTabs[nextIndex].path })
  },

  closeTab: (path) => {
    const { openTabs, activePath } = get()
    const idx = openTabs.findIndex(t => t.path === path)
    if (idx > -1) openTabs.splice(idx, 1)

    const nextActive =
      activePath === path
        ? (openTabs[idx - 1] || openTabs[0])?.path || null
        : activePath

    set({ openTabs: [...openTabs], activePath: nextActive })
  },

  setActive: (path) => set({ activePath: path }),

  paletteOpen: false,
  setPaletteOpen: (v) => set({ paletteOpen: v })
}))
