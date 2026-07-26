import { useState, useCallback, useMemo } from 'react'
import { steps, seedSelections } from '../data/products'
import { readFromStorage, writeToStorage, clearStorage } from './usePersistence'

// ─── PRODUCT MAP ──────────────────────────────────────────────────────────────

function buildProductMap() {
  const map = {}
  for (const step of steps) {
    for (const product of step.products) {
      map[product.id] = product
    }
  }
  return map
}

const PRODUCT_MAP = buildProductMap()

// ─── DEFAULT ACTIVE VARIANTS ──────────────────────────────────────────────────

function buildDefaultVariants() {
  const defaults = {}
  for (const step of steps) {
    for (const p of step.products) {
      defaults[p.id] = p.variants.length > 0 ? p.variants[0].id : '__default'
    }
  }
  return defaults
}

// ─── HOOK ─────────────────────────────────────────────────────────────────────

export function useStore() {
  const [openStep, setOpenStep] = useState(1)

  // Restore from localStorage on first render, fall back to seed data
  const [selections, setSelections] = useState(() => {
    return readFromStorage() ?? seedSelections
  })

  const [activeVariants, setActiveVariants] = useState(buildDefaultVariants)

  // ── Accordion ────────────────────────────────────────────────────────────────

  const toggleStep = useCallback((stepId) => {
    setOpenStep((prev) => (prev === stepId ? null : stepId))
  }, [])

  const goNextStep = useCallback((currentStepId) => {
    if (currentStepId < steps.length) setOpenStep(currentStepId + 1)
  }, [])

  // ── Variants ─────────────────────────────────────────────────────────────────

  const selectVariant = useCallback((productId, variantId) => {
    setActiveVariants((prev) => ({ ...prev, [productId]: variantId }))
  }, [])

  // ── Quantities ───────────────────────────────────────────────────────────────

  const getQty = useCallback(
    (productId, variantId) => selections[productId]?.[variantId] ?? 0,
    [selections]
  )

  const getActiveQty = useCallback(
    (productId) => {
      const variantId = activeVariants[productId] ?? '__default'
      return getQty(productId, variantId)
    },
    [activeVariants, getQty]
  )

  const setQty = useCallback((productId, variantId, qty) => {
    const clamped = Math.max(0, qty)
    setSelections((prev) => {
      const next = { ...prev }
      const pSel = { ...(next[productId] ?? {}) }

      if (clamped === 0) {
        delete pSel[variantId]
      } else {
        pSel[variantId] = clamped
      }

      if (Object.keys(pSel).length === 0) {
        delete next[productId]
      } else {
        next[productId] = pSel
      }

      // Auto-persist on every change
      writeToStorage(next)
      return next
    })
  }, [])

  const incrementActive = useCallback(
    (productId) => {
      const variantId = activeVariants[productId] ?? '__default'
      setQty(productId, variantId, getQty(productId, variantId) + 1)
    },
    [activeVariants, getQty, setQty]
  )

  const decrementActive = useCallback(
    (productId) => {
      const variantId = activeVariants[productId] ?? '__default'
      setQty(productId, variantId, getQty(productId, variantId) - 1)
    },
    [activeVariants, getQty, setQty]
  )

  // ── Derived ──────────────────────────────────────────────────────────────────

  const selectedCountForStep = useCallback(
    (stepId) => {
      const step = steps.find((s) => s.id === stepId)
      if (!step) return 0
      return step.products.filter((p) => {
        const pSel = selections[p.id]
        return pSel && Object.values(pSel).some((q) => q > 0)
      }).length
    },
    [selections]
  )

  const reviewItems = useMemo(() => {
    const items = []
    for (const [productId, variantMap] of Object.entries(selections)) {
      const product = PRODUCT_MAP[productId]
      if (!product) continue
      for (const [variantId, qty] of Object.entries(variantMap)) {
        if (qty <= 0) continue
        const variant =
          variantId === '__default'
            ? null
            : product.variants.find((v) => v.id === variantId)
        items.push({
          productId,
          variantId,
          product,
          variant,
          qty,
          linePrice: product.price * qty,
          lineComparePrice: product.comparePrice ? product.comparePrice * qty : null,
          billingPeriod: product.billingPeriod ?? null,
          priceLabel: product.priceLabel ?? null,
        })
      }
    }
    return items
  }, [selections])

  const totals = useMemo(() => {
    let total = 0
    let compareTotal = 0
    for (const item of reviewItems) {
      total += item.linePrice
      compareTotal += item.lineComparePrice ?? item.linePrice
    }
    return {
      total: parseFloat(total.toFixed(2)),
      compareTotal: parseFloat(compareTotal.toFixed(2)),
      savings: parseFloat((compareTotal - total).toFixed(2)),
    }
  }, [reviewItems])

  const isProductSelected = useCallback(
    (productId) => {
      const pSel = selections[productId]
      return !!pSel && Object.values(pSel).some((q) => q > 0)
    },
    [selections]
  )

  // ── Persistence actions ───────────────────────────────────────────────────────

  /** Explicit save — called by "Save my system for later". Already auto-saved,
   *  but this lets the UI show a confirmation toast. */
  const saveSystem = useCallback(() => {
    writeToStorage(selections)
  }, [selections])

  /** Reset to seed state and clear localStorage. */
  const resetSystem = useCallback(() => {
    clearStorage()
    setSelections(seedSelections)
    setOpenStep(1)
  }, [])

  return {
    openStep,
    toggleStep,
    goNextStep,
    activeVariants,
    selectVariant,
    getQty,
    getActiveQty,
    setQty,
    incrementActive,
    decrementActive,
    selectedCountForStep,
    reviewItems,
    totals,
    isProductSelected,
    saveSystem,
    resetSystem,
  }
}
