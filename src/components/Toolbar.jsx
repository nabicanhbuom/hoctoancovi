import { Play, Download, Settings, Loader2, Package } from 'lucide-react';
import { COMPILE_MODES, OUTPUT_FORMATS, ALLOWED_PACKAGES } from '../utils/constants';

export default function Toolbar({
  mode,
  setMode,
  format,
  setFormat,
  packages,
  setPackages,
  isCompiling,
  onCompile,
  onDownload,
  canDownload,
  showSettings,
  setShowSettings,
}) {
  const handlePackageToggle = (pkg) => {
    if (packages.includes(pkg)) {
      setPackages(packages.filter(p => p !== pkg));
    } else {
      setPackages([...packages, pkg]);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4">
      <div className="flex flex-wrap items-center gap-3">
        {/* Mode selector */}
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium text-gray-600">Mode:</label>
          <select
            value={mode}
            onChange={(e) => setMode(e.target.value)}
            className="px-3 py-1.5 text-sm border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
          >
            {COMPILE_MODES.map(m => (
              <option key={m.value} value={m.value}>{m.label}</option>
            ))}
          </select>
        </div>

        {/* Format selector */}
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium text-gray-600">Format:</label>
          <select
            value={format}
            onChange={(e) => setFormat(e.target.value)}
            className="px-3 py-1.5 text-sm border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
          >
            {OUTPUT_FORMATS.map(f => (
              <option key={f.value} value={f.value}>{f.label}</option>
            ))}
          </select>
        </div>

        {/* Packages button */}
        <button
          onClick={() => setShowSettings(!showSettings)}
          className={`flex items-center gap-1.5 px-3 py-1.5 text-sm rounded-md transition-colors ${
            showSettings 
              ? 'bg-primary-100 text-primary-700' 
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          <Package className="w-4 h-4" />
          <span>Packages ({packages.length})</span>
        </button>

        <div className="flex-1" />

        {/* Action buttons */}
        <button
          onClick={onCompile}
          disabled={isCompiling}
          className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
        >
          {isCompiling ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Đang biên dịch...</span>
            </>
          ) : (
            <>
              <Play className="w-4 h-4" />
              <span>Biên dịch</span>
            </>
          )}
        </button>

        <button
          onClick={onDownload}
          disabled={!canDownload}
          className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
        >
          <Download className="w-4 h-4" />
          <span>Tải PDF</span>
        </button>
      </div>

      {/* Packages panel */}
      {showSettings && (
        <div className="mt-4 pt-4 border-t">
          <h4 className="text-sm font-medium text-gray-700 mb-3 flex items-center gap-2">
            <Package className="w-4 h-4" />
            Chọn packages cần nạp:
          </h4>
          <div className="flex flex-wrap gap-2 max-h-40 overflow-y-auto">
            {ALLOWED_PACKAGES.map(pkg => (
              <label
                key={pkg}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-sm rounded-full cursor-pointer transition-colors ${
                  packages.includes(pkg)
                    ? 'bg-primary-100 text-primary-700 border border-primary-300'
                    : 'bg-gray-100 text-gray-600 border border-gray-200 hover:bg-gray-200'
                }`}
              >
                <input
                  type="checkbox"
                  checked={packages.includes(pkg)}
                  onChange={() => handlePackageToggle(pkg)}
                  className="sr-only"
                />
                <span>{pkg}</span>
              </label>
            ))}
          </div>
          <p className="mt-2 text-xs text-gray-500">
            💡 Nếu mode là "Auto", hệ thống sẽ tự động phát hiện packages cần thiết.
          </p>
        </div>
      )}
    </div>
  );
}
