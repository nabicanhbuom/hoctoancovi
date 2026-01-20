// API Configuration
const API_BASE_URL = import.meta.env.VITE_API_URL || 'API THỰC TẾ';

/**
 * Compile TikZ/LaTeX snippet → PNG/PDF
 * Endpoint: POST /compile
 */
export async function compileTikz({
  source,
  mode = 'auto',
  format = 'png',
  density = 300,
  packages = null,
  preamble = '',
  transparent = true,
  returnLog = false,
}) {
  const response = await fetch(`${API_BASE_URL}/compile`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      source,
      mode,
      format,
      density,
      packages,
      preamble,
      transparent,
      return_log: returnLog,
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || `HTTP ${response.status}`);
  }

  return data;
}

/**
 * Compile full .tex document → PDF
 * Endpoint: POST /compile-tex
 */
export async function compileFullTex({
  tex,
  engine = 'pdflatex',
  returnLog = false,
  assets = null,
}) {
  const response = await fetch(`${API_BASE_URL}/compile-tex`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      tex,
      engine,
      return_log: returnLog,
      assets,
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || `HTTP ${response.status}`);
  }

  return data;
}

/**
 * Smart compile - auto detect mode and packages
 * Endpoint: POST /compile-smart
 */
export async function compileSmart({
  source,
  mode = 'auto',
  packages = null,
  autoDetectPackages = true,
  customPreamble = '',
  format = 'pdf',
  density = 300,
  transparent = true,
  assets = null,
  returnLog = false,
}) {
  const response = await fetch(`${API_BASE_URL}/compile-smart`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      source,
      mode,
      packages,
      auto_detect_packages: autoDetectPackages,
      custom_preamble: customPreamble,
      format,
      density,
      transparent,
      assets,
      return_log: returnLog,
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || `HTTP ${response.status}`);
  }

  return data;
}

/**
 * Health check
 */
export async function healthCheck() {
  const response = await fetch(`${API_BASE_URL}/`);
  return response.json();
}

/**
 * Get allowed packages list
 */
export async function getPackages() {
  const response = await fetch(`${API_BASE_URL}/packages`);
  return response.json();
}

/**
 * Convert base64 to Blob
 */
export function base64ToBlob(base64, mimeType) {
  const byteCharacters = atob(base64);
  const byteNumbers = new Array(byteCharacters.length);
  for (let i = 0; i < byteCharacters.length; i++) {
    byteNumbers[i] = byteCharacters.charCodeAt(i);
  }
  const byteArray = new Uint8Array(byteNumbers);
  return new Blob([byteArray], { type: mimeType });
}

/**
 * Download file from base64
 */
export function downloadBase64File(base64, filename, mimeType) {
  const blob = base64ToBlob(base64, mimeType);
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
