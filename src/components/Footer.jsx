import { Heart, Github } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-primary-800 text-primary-100 py-4">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-1 text-sm">
            <span>Made with</span>
            <Heart className="w-4 h-4 text-red-400 fill-red-400" />
            <span>by</span>
            <span className="font-semibold text-white">Nguyễn Hữu Phúc</span>
          </div>
          <div className="text-sm text-primary-300">
            © {new Date().getFullYear()} LaTeX Compiler. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
