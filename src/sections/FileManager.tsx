import { useEffect, useRef, useState, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Upload, 
  Download, 
  File, 
  FileText, 
  Image, 
  FileSpreadsheet,
  Trash2,
  X,
  CheckCircle,
  AlertCircle
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface FileItem {
  id: string;
  name: string;
  type: string;
  size: string;
  uploadedAt: string;
  category: 'document' | 'image' | 'spreadsheet' | 'other';
}

const mockFiles: FileItem[] = [
  {
    id: '1',
    name: 'Keiday_Ali_CV_2024.pdf',
    type: 'application/pdf',
    size: '245 KB',
    uploadedAt: '2024-01-15',
    category: 'document',
  },
  {
    id: '2',
    name: 'Research_Portfolio.pdf',
    type: 'application/pdf',
    size: '3.2 MB',
    uploadedAt: '2024-01-10',
    category: 'document',
  },
  {
    id: '3',
    name: 'CERC_Migration_Report.pdf',
    type: 'application/pdf',
    size: '1.8 MB',
    uploadedAt: '2023-12-20',
    category: 'document',
  },
  {
    id: '4',
    name: 'Policy_Analysis_Data.xlsx',
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    size: '456 KB',
    uploadedAt: '2023-11-15',
    category: 'spreadsheet',
  },
];

const FileManager = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<HTMLDivElement>(null);
  const [files, setFiles] = useState<FileItem[]>(mockFiles);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<{ [key: string]: number }>({});
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    const items = itemsRef.current;

    if (!section || !content || !items) return;

    // Set initial state
    gsap.set(section, { y: '100%' });

    const scrollTl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top bottom',
        end: '+=150%',
        pin: true,
        scrub: 0.5,
      },
    });

    // Entrance animation
    scrollTl.fromTo(
      section,
      { y: '100%' },
      { y: '0%', ease: 'none', duration: 0.3 }
    );

    // Items reveal
    scrollTl.fromTo(
      items.querySelectorAll('.file-item'),
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, stagger: 0.05, ease: 'none', duration: 0.25 },
      0.1
    );

    // Exit animation
    scrollTl.to(
      section,
      { y: '-20%', opacity: 0.5, ease: 'none', duration: 0.2 },
      0.8
    );

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  const getFileIcon = (category: string) => {
    switch (category) {
      case 'document':
        return <FileText className="w-6 h-6 text-black/50" />;
      case 'image':
        return <Image className="w-6 h-6 text-black/50" />;
      case 'spreadsheet':
        return <FileSpreadsheet className="w-6 h-6 text-black/50" />;
      default:
        return <File className="w-6 h-6 text-black/50" />;
    }
  };

  const getFileCategory = (type: string): FileItem['category'] => {
    if (type.includes('pdf') || type.includes('word') || type.includes('text')) {
      return 'document';
    }
    if (type.includes('image') || type.includes('png') || type.includes('jpg')) {
      return 'image';
    }
    if (type.includes('sheet') || type.includes('excel') || type.includes('csv')) {
      return 'spreadsheet';
    }
    return 'other';
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const droppedFiles = Array.from(e.dataTransfer.files);
    handleFiles(droppedFiles);
  }, []);

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(e.target.files || []);
    handleFiles(selectedFiles);
  }, []);

  const handleFiles = (newFiles: File[]) => {
    newFiles.forEach((file, index) => {
      const fileId = `upload-${Date.now()}-${index}`;
      
      // Simulate upload progress
      let progress = 0;
      const interval = setInterval(() => {
        progress += 10;
        setUploadProgress((prev) => ({ ...prev, [fileId]: progress }));
        
        if (progress >= 100) {
          clearInterval(interval);
          
          // Add file to list
          const newFileItem: FileItem = {
            id: fileId,
            name: file.name,
            type: file.type,
            size: formatFileSize(file.size),
            uploadedAt: new Date().toISOString().split('T')[0],
            category: getFileCategory(file.type),
          };
          
          setFiles((prev) => [newFileItem, ...prev]);
          setUploadProgress((prev) => {
            const updated = { ...prev };
            delete updated[fileId];
            return updated;
          });
          
          showNotification('success', `File "${file.name}" uploaded successfully!`);
        }
      }, 100);
    });
  };

  const handleDelete = (fileId: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== fileId));
    showNotification('success', 'File deleted successfully');
  };

  const handleDownload = (file: FileItem) => {
    showNotification('success', `Downloading "${file.name}"...`);
    const link = document.createElement('a');
    link.href = '#';
    link.download = file.name;
    link.click();
  };

  const showNotification = (type: 'success' | 'error', message: string) => {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 3000);
  };

  return (
    <section
      ref={sectionRef}
      id="files"
      className="section-pinned bg-[#F3F0EA] z-[90]"
    >
      <div ref={contentRef} className="w-full h-full">
        <div className="h-full flex flex-col px-6 md:px-12 lg:px-20 py-20">
          {/* Header */}
          <div className="mb-10">
            <span className="font-heading text-xs uppercase tracking-widest text-black/50 mb-4 block">
              File Manager
            </span>
            <h2 className="font-heading text-display-sm font-bold text-black">
              Upload & Download Files
            </h2>
          </div>

          {/* Content */}
          <div ref={itemsRef} className="flex-1 overflow-auto">
            {/* Upload Zone */}
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`file-upload-zone mb-6 ${isDragging ? 'dragover' : ''}`}
            >
              <input
                ref={fileInputRef}
                type="file"
                multiple
                onChange={handleFileInput}
                className="hidden"
              />
              <div className="w-16 h-16 rounded-full bg-black/5 flex items-center justify-center mx-auto mb-4">
                <Upload className="w-8 h-8 text-black/40" />
              </div>
              <p className="font-heading text-lg font-medium text-black/70 mb-2">
                Drop files here or click to upload
              </p>
              <p className="font-heading text-sm text-black/40">
                Supports PDF, Word, Excel, Images (max 10MB each)
              </p>
            </div>

            {/* Upload Progress */}
            {Object.entries(uploadProgress).length > 0 && (
              <div className="mb-6 space-y-3">
                {Object.entries(uploadProgress).map(([id, progress]) => (
                  <div key={id} className="bg-white rounded-lg p-4 border border-black/5">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-heading text-sm text-black/70">Uploading...</span>
                      <span className="font-heading text-sm text-black/50">{progress}%</span>
                    </div>
                    <div className="w-full h-2 bg-black/5 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-black transition-all duration-300"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* File List */}
            <div className="space-y-3">
              <div className="file-item flex items-center justify-between mb-4">
                <h3 className="font-heading text-lg font-semibold text-black">
                  Your Files ({files.length})
                </h3>
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-black text-white text-sm font-medium rounded-lg hover:bg-black/80 transition-colors"
                >
                  <Upload className="w-4 h-4" />
                  Add Files
                </button>
              </div>

              {files.length === 0 ? (
                <div className="text-center py-12 bg-white rounded-xl border border-black/5">
                  <File className="w-12 h-12 text-black/20 mx-auto mb-4" />
                  <p className="font-heading text-black/50">No files yet</p>
                  <p className="font-heading text-sm text-black/30">Upload your first file above</p>
                </div>
              ) : (
                <div className="grid gap-3">
                  {files.map((file) => (
                    <div
                      key={file.id}
                      className="file-item flex items-center gap-4 p-4 bg-white rounded-xl border border-black/5 hover:border-black/10 hover:shadow-sm transition-all group"
                    >
                      <div className="w-12 h-12 rounded-lg bg-[#F3F0EA] flex items-center justify-center flex-shrink-0">
                        {getFileIcon(file.category)}
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <p className="font-heading text-sm font-medium text-black truncate">
                          {file.name}
                        </p>
                        <div className="flex items-center gap-3 mt-1">
                          <span className="font-heading text-xs text-black/40">{file.size}</span>
                          <span className="w-1 h-1 rounded-full bg-black/20" />
                          <span className="font-heading text-xs text-black/40">{file.uploadedAt}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => handleDownload(file)}
                          className="p-2 text-black/40 hover:text-black hover:bg-black/5 rounded-lg transition-colors"
                          title="Download"
                        >
                          <Download className="w-5 h-5" />
                        </button>
                        <button
                          onClick={() => handleDelete(file.id)}
                          className="p-2 text-black/40 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          title="Delete"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Quick Downloads */}
            <div className="mt-8 pt-6 border-t border-black/5">
              <h3 className="font-heading text-sm font-semibold text-black/50 uppercase tracking-wider mb-4">
                Quick Downloads
              </h3>
              <div className="flex flex-wrap gap-3">
                <a
                  href="#"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-black/10 rounded-lg font-heading text-sm text-black/70 hover:bg-black/5 transition-colors"
                >
                  <FileText className="w-4 h-4" />
                  Download CV (PDF)
                </a>
                <a
                  href="#"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-black/10 rounded-lg font-heading text-sm text-black/70 hover:bg-black/5 transition-colors"
                >
                  <FileText className="w-4 h-4" />
                  Research Portfolio
                </a>
                <a
                  href="#"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-black/10 rounded-lg font-heading text-sm text-black/70 hover:bg-black/5 transition-colors"
                >
                  <FileSpreadsheet className="w-4 h-4" />
                  Project Data (Excel)
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Notification */}
      {notification && (
        <div className="fixed bottom-4 right-4 z-[200] animate-fade-in">
          <div
            className={`flex items-center gap-3 px-4 py-3 rounded-lg shadow-lg ${
              notification.type === 'success'
                ? 'bg-black text-white'
                : 'bg-red-500 text-white'
            }`}
          >
            {notification.type === 'success' ? (
              <CheckCircle className="w-5 h-5" />
            ) : (
              <AlertCircle className="w-5 h-5" />
            )}
            <span className="font-heading text-sm">{notification.message}</span>
            <button
              onClick={() => setNotification(null)}
              className="ml-2 hover:opacity-70"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default FileManager;
