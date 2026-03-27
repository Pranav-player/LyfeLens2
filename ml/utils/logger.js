/**
 * Log info
 */
export const logInfo = (message, data = null) => {
  console.log(`[INFO] ${message}`, data || "");
};

/**
 * Log warning
 */
export const logWarn = (message, data = null) => {
  console.warn(`[WARN] ${message}`, data || "");
};

/**
 * Log error
 */
export const logError = (message, error = null) => {
  console.error(`[ERROR] ${message}`, error || "");
};

/**
 * Debug logs (can be disabled)
 */
const DEBUG = true;

export const logDebug = (message, data = null) => {
  if (!DEBUG) return;

  console.log(`[DEBUG] ${message}`, data || "");
};