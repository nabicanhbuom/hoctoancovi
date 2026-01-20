import { useState, useCallback } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Editor from './components/Editor';
import Preview from './components/Preview';
import Toolbar from './components/Toolbar';
import SourceSelector from './components/SourceSelector';
import { compileTikz, compileFullTex, downloadBase64File } from './utils/api';

function App() {
  // Editor state
  const [source, setSource] = useState('');
  const [loadedFileName, setLoadedFileName] = useState(null);

  // Compile options
  const [mode, setMode] = useState('auto');
  const [format, setFormat] = useState('pdf');
  const [packages, setPackages] = useState([]);
  const [showSettings, setShowSettings] = useState(false);

  // Result state
  const [pdfBase64, setPdfBase64] = useState(null);
  const [imageBase64, setImageBase64] = useState(null);
  const [detectedPackages, setDetectedPackages] = useState(null);
  const [isCompiling, setIsCompiling] = useState(false);
  const [error, setError] = useState(null);

  // Check if source is a full document
  const isFullDocument = source.includes('\\documentclass');

  // Compile handler
  const handleCompile = useCallback(async () => {
    if (!source.trim()) {
      setError('Vui lòng nhập nội dung LaTeX');
      return;
    }

    setIsCompiling(true);
    setError(null);
    setPdfBase64(null);
    setImageBase64(null);
    setDetectedPackages(null);

    try {
      let result;

      if (isFullDocument || mode === 'full') {
        // Use /compile-tex for full documents
        result = await compileFullTex({
          tex: source,
          returnLog: true,
        });
        
        if (result.ok && result.pdf_base64) {
          setPdfBase64(result.pdf_base64);
        } else {
          throw new Error(result.log || 'Biên dịch thất bại');
        }
      } else {
        // Use /compile for TikZ/snippets
        result = await compileTikz({
          source,
          mode,
          format,
          packages: packages.length > 0 ? packages : null,
          returnLog: true,
        });

        if (result.ok) {
          if (result.pdf_base64) {
            setPdfBase64(result.pdf_base64);
          }
          if (result.image_base64) {
            setImageBase64(result.image_base64);
          }
        } else {
          throw new Error(result.log || 'Biên dịch thất bại');
        }
      }

      if (result.detected_packages) {
        setDetectedPackages(result.detected_packages);
      }

    } catch (err) {
      console.error('Compile error:', err);
      setError(err.message || 'Có lỗi xảy ra khi biên dịch');
    } finally {
      setIsCompiling(false);
    }
  }, [source, mode, format, packages, isFullDocument]);

  // Download handler
  const handleDownload = useCallback(() => {
    const filename = loadedFileName 
      ? loadedFileName.replace(/\.tex$/i, '.pdf')
      : 'document.pdf';

    if (pdfBase64) {
      downloadBase64File(pdfBase64, filename, 'application/pdf');
    } else if (imageBase64) {
      downloadBase64File(imageBase64, filename.replace('.pdf', '.png'), 'image/png');
    }
  }, [pdfBase64, imageBase64, loadedFileName]);

  // Source selector handler
  const handleSourceSelect = useCallback((code) => {
    setSource(code);
    setLoadedFileName(null);
    setPdfBase64(null);
    setImageBase64(null);
    setError(null);
  }, []);

  // File load handler
  const handleFileLoad = useCallback((filename) => {
    setLoadedFileName(filename);
    setPdfBase64(null);
    setImageBase64(null);
    setError(null);
  }, []);

  const canDownload = !!(pdfBase64 || imageBase64);

  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      <Header />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6">
        {/* Top bar with source selector */}
        <div className="flex items-center justify-between mb-4">
          <SourceSelector onSelect={handleSourceSelect} />
          {loadedFileName && (
            <div className="text-sm text-gray-600">
              📄 {loadedFileName}
            </div>
          )}
          {isFullDocument && (
            <div className="text-sm bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
              Full Document detected
            </div>
          )}
        </div>

        {/* Toolbar */}
        <div className="mb-4">
          <Toolbar
            mode={mode}
            setMode={setMode}
            format={format}
            setFormat={setFormat}
            packages={packages}
            setPackages={setPackages}
            isCompiling={isCompiling}
            onCompile={handleCompile}
            onDownload={handleDownload}
            canDownload={canDownload}
            showSettings={showSettings}
            setShowSettings={setShowSettings}
          />
        </div>

        {/* Editor and Preview */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4" style={{ height: 'calc(100vh - 380px)', minHeight: '400px' }}>
          <Editor
            value={source}
            onChange={setSource}
            onFileLoad={handleFileLoad}
          />
          <Preview
            pdfBase64={pdfBase64}
            imageBase64={imageBase64}
            isLoading={isCompiling}
            error={error}
            detectedPackages={detectedPackages}
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;
