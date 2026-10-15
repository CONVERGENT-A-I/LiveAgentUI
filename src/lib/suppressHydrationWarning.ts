/**
 * Suppress hydration warnings caused by browser extensions
 * 
 * Browser extensions (like password managers, form fillers, etc.) often inject
 * attributes into the DOM which causes React hydration warnings. These are harmless
 * but clutter the console. This utility suppresses those specific warnings.
 */

export function suppressExtensionHydrationWarnings() {
  if (typeof window === 'undefined') return

  const originalError = console.error
  console.error = (...args) => {
    const errorMessage = args[0]?.toString() || ''
    
    // Suppress hydration errors caused by browser extensions
    if (
      errorMessage.includes('Hydration failed') &&
      (errorMessage.includes('bis_skin_checked') ||
       errorMessage.includes('bis_register') ||
       errorMessage.includes('__processed_'))
    ) {
      return
    }

    // Suppress extension fetch errors
    if (
      errorMessage.includes('Failed to fetch') &&
      errorMessage.includes('chrome-extension://')
    ) {
      return
    }

    // Call original console.error for all other errors
    originalError(...args)
  }
}
