import 'fake-indexeddb/auto'
import { configure } from '@testing-library/react'

configure({ asyncUtilTimeout: 5000 })

// Radix positions tooltips with ResizeObserver, which jsdom does not provide.
globalThis.ResizeObserver ??= class {
  observe() {}
  unobserve() {}
  disconnect() {}
}
