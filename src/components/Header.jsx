import { FileText } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-primary-700 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-white/20 p-2 rounded-lg">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold">LaTeX Compiler</h1>
              <p className="text-primary-200 text-xs">Biên dịch LaTeX/TikZ trực tuyến</p>
            </div>
          </div>
          <div className="text-right text-sm">
            <p className="text-primary-200">v1.0.0</p>
          </div>
        </div>
      </div>
    </header>
  );
}
