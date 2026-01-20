import { FileText, Image, AlertCircle, Loader2 } from 'lucide-react';

export default function Preview({ 
  pdfBase64, 
  imageBase64, 
  isLoading, 
  error,
  detectedPackages 
}) {
  return (
    <div className="flex flex-col h-full bg-white rounded-lg shadow-md overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2 bg-gray-50 border-b">
        <div className="flex items-center gap-2">
          <FileText className="w-4 h-4 text-primary-600" />
          <span className="font-medium text-gray-700">Preview</span>
        </div>
        {detectedPackages && detectedPackages.length > 0 && (
          <div className="text-xs text-gray-500">
            Detected: {detectedPackages.join(', ')}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 relative overflow-auto">
        {isLoading ? (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-50">
            <div className="text-center">
              <Loader2 className="w-12 h-12 text-primary-500 animate-spin mx-auto mb-3" />
              <p className="text-gray-600">Đang biên dịch...</p>
            </div>
          </div>
        ) : error ? (
          <div className="absolute inset-0 flex items-center justify-center p-6">
            <div className="max-w-md text-center">
              <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-3" />
              <h3 className="text-lg font-medium text-red-700 mb-2">Lỗi biên dịch</h3>
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-left">
                <pre className="text-sm text-red-600 whitespace-pre-wrap break-words max-h-60 overflow-auto">
                  {error}
                </pre>
              </div>
            </div>
          </div>
        ) : pdfBase64 ? (
          <iframe
            src={`data:application/pdf;base64,${pdfBase64}`}
            className="w-full h-full border-0"
            title="PDF Preview"
          />
        ) : imageBase64 ? (
          <div className="pdf-viewer absolute inset-0 flex items-center justify-center p-4">
            <img
              src={`data:image/png;base64,${imageBase64}`}
              alt="LaTeX Output"
              className="max-w-full max-h-full object-contain shadow-lg rounded"
            />
          </div>
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-gray-400">
              <Image className="w-16 h-16 mx-auto mb-3 opacity-50" />
              <p>Kết quả sẽ hiển thị tại đây</p>
              <p className="text-sm mt-1">Nhấn "Biên dịch" để bắt đầu</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
