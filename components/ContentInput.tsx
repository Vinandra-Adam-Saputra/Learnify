import React, { useState, useRef } from 'react';
import { UploadCloud, FileText, X, AlertCircle } from 'lucide-react';
import * as mammoth from 'mammoth';

interface ContentInputProps {
  onSubmit: (text: string) => void;
  isLoading: boolean;
}

type InputMode = 'paste' | 'upload';

export const ContentInput: React.FC<ContentInputProps> = ({ onSubmit, isLoading }) => {
  const [mode, setMode] = useState<InputMode>('paste');
  const [pastedText, setPastedText] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [fileContent, setFileContent] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Function to clean extracted text
  const cleanText = (text: string): string => {
    return text
      // Remove null characters and control characters
      .replace(/\0/g, '')
      .replace(/[\x00-\x08\x0B-\x0C\x0E-\x1F\x7F]/g, '')
      // Fix common PDF extraction issues
      .replace(/\\n/g, '\n')
      .replace(/\\r/g, '\r')
      .replace(/\\t/g, '\t')
      .replace(/\\/g, '')
      // Remove excessive whitespace
      .replace(/\s+/g, ' ')
      .replace(/\n\s+\n/g, '\n\n')
      // Trim each line
      .split('\n')
      .map(line => line.trim())
      .filter(line => line.length > 0)
      .join('\n')
      .trim();
  };

  // Simple PDF text extraction function
  const extractTextFromPDF = async (uint8Array: Uint8Array): Promise<string> => {
    try {
      const text = new TextDecoder('utf-8', { fatal: false }).decode(uint8Array);
      
      // Extract text between parentheses (simple approach)
      const matches = text.match(/\(([^)]+)\)/g);
      if (matches) {
        const extracted = matches
          .map(m => m.slice(1, -1))
          .join(' ');
        
        return cleanText(extracted);
      }
      
      return '';
    } catch (err) {
      console.error('PDF extraction error:', err);
      return '';
    }
  };

  const handleFileChange = async (selectedFile: File | null) => {
    if (!selectedFile) return;

    setError(null);
    setFileContent('');

    try {
      if (selectedFile.type === 'text/plain') {
        const reader = new FileReader();
        reader.onload = (e) => {
          const text = e.target?.result as string;
          const cleanedText = cleanText(text);
          setFileContent(cleanedText);
          setFile(selectedFile);
        };
        reader.onerror = () => {
          setError('Failed to read the file.');
          setFile(null);
        };
        reader.readAsText(selectedFile);
      } else if (selectedFile.type === 'application/pdf') {
        // Handle PDF files
        const arrayBuffer = await selectedFile.arrayBuffer();
        const uint8Array = new Uint8Array(arrayBuffer);
        
        // Extract text from PDF using a simple method
        const text = await extractTextFromPDF(uint8Array);
        
        if (text.trim().length > 10) {
          setFileContent(text);
          setFile(selectedFile);
        } else {
          setError('Could not extract text from PDF. The file might be scanned or image-based. Please copy and paste the text manually.');
          setFile(null);
        }
      } else if (selectedFile.name.endsWith('.docx') || selectedFile.name.endsWith('.doc')) {
        // Handle Word files
        const arrayBuffer = await selectedFile.arrayBuffer();
        
        try {
          const result = await mammoth.extractRawText({ arrayBuffer });
          const text = cleanText(result.value);
          
          if (text.trim().length > 10) {
            setFileContent(text);
            setFile(selectedFile);
          } else {
            setError('Could not extract text from Word document. Please copy and paste the text manually.');
            setFile(null);
          }
        } catch (err) {
          console.error('Word extraction error:', err);
          setError('Failed to read Word document. Please try copying and pasting the text instead.');
          setFile(null);
        }
      } else {
        setError(`Unsupported file type: ${selectedFile.type || 'unknown'}. Please upload a .txt, .pdf, or .docx file.`);
        setFile(null);
      }
    } catch (err) {
      setError('An error occurred while processing the file. Please try again or paste the text manually.');
      setFile(null);
    }
  };

  const onDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };
  
  const onDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };
  
  const onDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };
  
  const onDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFileChange(e.dataTransfer.files[0]);
      e.dataTransfer.clearData();
    }
  };

  const onFileButtonClick = () => {
    fileInputRef.current?.click();
  };

  const clearFile = () => {
    setFile(null);
    setFileContent('');
    setError(null);
    if(fileInputRef.current) {
        fileInputRef.current.value = "";
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === 'paste') {
      onSubmit(pastedText);
    } else if (mode === 'upload' && fileContent) {
      onSubmit(fileContent);
    }
  };

  const isSubmittable = (mode === 'paste' && pastedText.trim()) || (mode === 'upload' && fileContent.trim());

  return (
    <div className="w-full">
        <div className="mb-4 border-b border-gray-200 dark:border-gray-700">
            <nav className="-mb-px flex space-x-6" aria-label="Tabs">
                <button
                    onClick={() => setMode('paste')}
                    className={`${
                        mode === 'paste'
                        ? 'border-primary-500 text-primary-600 dark:text-primary-400'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:hover:text-gray-300 dark:hover:border-gray-500'
                    } whitespace-nowrap py-3 px-1 border-b-2 font-medium text-sm transition-colors`}
                >
                    Paste Text
                </button>
                <button
                    onClick={() => setMode('upload')}
                    className={`${
                        mode === 'upload'
                        ? 'border-primary-500 text-primary-600 dark:text-primary-400'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:hover:text-gray-300 dark:hover:border-gray-500'
                    } whitespace-nowrap py-3 px-1 border-b-2 font-medium text-sm transition-colors`}
                >
                    Upload File
                </button>
            </nav>
        </div>

      <form onSubmit={handleSubmit} className="w-full space-y-4">
        {mode === 'paste' ? (
             <textarea
                value={pastedText}
                onChange={(e) => setPastedText(e.target.value)}
                placeholder="Paste your text here (English or Indonesian)..."
                className="w-full h-48 p-4 bg-gray-100 dark:bg-gray-700/50 border-2 border-transparent focus:bg-white dark:focus:bg-gray-700 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                disabled={isLoading}
            />
        ) : (
            <div className="flex flex-col items-center space-y-4">
                {/* Warning Box */}
                <div className="w-full p-4 flex items-start text-sm bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg" role="alert">
                  <AlertCircle className="w-5 h-5 mr-3 flex-shrink-0 text-blue-600 dark:text-blue-400" />
                  <div className="text-blue-800 dark:text-blue-300">
                    <p className="font-semibold mb-1">📌 Important Note:</p>
                    <p>
                      If your PDF file fails to load, please try uploading the <strong>Word/DOCX version</strong> instead. 
                    </p>
                    <p className="mt-1 text-xs italic">
                      (Jika file PDF gagal dimuat, coba upload versi <strong>Word/DOCX</strong>.)
                    </p>
                  </div>
                </div>

                <div
                    onDragEnter={onDragEnter}
                    onDragLeave={onDragLeave}
                    onDragOver={onDragOver}
                    onDrop={onDrop}
                    onClick={onFileButtonClick}
                    className={`w-full h-48 flex flex-col items-center justify-center p-4 border-2 border-dashed rounded-lg cursor-pointer transition-colors ${
                        isDragging ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20' : 'border-gray-300 dark:border-gray-600 hover:border-primary-400 dark:hover:border-primary-500'
                    }`}
                >
                    <input
                        ref={fileInputRef}
                        type="file"
                        className="hidden"
                        accept=".txt,.pdf,.doc,.docx"
                        onChange={(e) => handleFileChange(e.target.files ? e.target.files[0] : null)}
                        disabled={isLoading}
                    />
                    <UploadCloud className="w-10 h-10 text-gray-400 mb-2" />
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                        <span className="font-semibold text-primary-600 dark:text-primary-400">Click to upload</span> or drag and drop
                    </p>
                    <p className="text-xs text-gray-400 dark:text-gray-500">TXT, PDF, or DOCX</p>
                </div>
                {error && (
                    <div className="w-full p-3 flex items-start text-sm text-yellow-800 rounded-lg bg-yellow-50 dark:bg-gray-800 dark:text-yellow-300" role="alert">
                        <AlertCircle className="w-5 h-5 mr-2 flex-shrink-0" />
                        <span className="sr-only">Info</span>
                        <div>{error}</div>
                    </div>
                )}
                {file && (
                    <div className="w-full p-3 flex items-center justify-between bg-gray-100 dark:bg-gray-700 rounded-lg">
                        <div className="flex items-center min-w-0">
                            <FileText className="w-5 h-5 text-primary-500 mr-3 flex-shrink-0" />
                            <span className="text-sm font-medium truncate">{file.name}</span>
                        </div>
                        <button type="button" onClick={clearFile} disabled={isLoading} className="p-1 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 rounded-full hover:bg-gray-200 dark:hover:bg-gray-600 flex-shrink-0 ml-2">
                            <X className="w-4 h-4" />
                        </button>
                    </div>
                )}
            </div>
        )}
       
        <button
          type="submit"
          disabled={isLoading || !isSubmittable}
          className="w-full flex justify-center items-center px-6 py-4 bg-primary-600 text-white font-bold text-lg rounded-lg shadow-lg hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:bg-primary-300 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105"
        >
          {isLoading ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Processing...
            </>
          ) : (
            'Start Learning'
          )}
        </button>
      </form>
    </div>
  );
};