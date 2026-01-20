import { useRef } from 'react';
import { Upload, FileCode, Trash2 } from 'lucide-react';

export default function Editor({ value, onChange, onFileLoad }) {
  const fileInputRef = useRef(null);

  const handleFileSelect = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result;
      if (typeof content === 'string') {
        onChange(content);
        onFileLoad?.(file.name);
      }
    };
    reader.readAsText(file);
    
    // Reset input
    e.target.value = '';
  };

  const handleClear = () => {
    onChange('');
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-lg shadow-md overflow-hidden">
      {/* Toolbar */}
      <div className="flex items-center justify-between px-4 py-2 bg-gray-50 border-b">
        <div className="flex items-center gap-2">
          <FileCode className="w-4 h-4 text-primary-600" />
          <span className="font-medium text-gray-700">Editor</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center gap-1.5 px-3 py-1.5 text-sm bg-primary-50 text-primary-700 rounded hover:bg-primary-100 transition-colors"
            title="Tải file .tex"
          >
            <Upload className="w-4 h-4" />
            <span>Tải file</span>
          </button>
          <button
            onClick={handleClear}
            className="flex items-center gap-1.5 px-3 py-1.5 text-sm bg-red-50 text-red-600 rounded hover:bg-red-100 transition-colors"
            title="Xóa nội dung"
          >
            <Trash2 className="w-4 h-4" />
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".tex,.txt"
            onChange={handleFileSelect}
            className="hidden"
          />
        </div>
      </div>

      {/* Editor area */}
      <div className="flex-1 relative">
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="editor-textarea absolute inset-0 w-full h-full p-4 resize-none border-0 bg-gray-900 text-gray-100"
          placeholder="Nhập code LaTeX hoặc TikZ tại đây...

Ví dụ TikZ:
\draw (0,0) -- (1,1);

Hoặc full document:
\documentclass{article}
\begin{document}
Hello World!
\end{document}"
          spellCheck={false}
        />
      </div>

      {/* Status bar */}
      <div className="px-4 py-1.5 bg-gray-800 text-gray-400 text-xs flex items-center justify-between">
        <span>LaTeX / TikZ</span>
        <span>{value.length} ký tự</span>
      </div>
    </div>
  );
}
