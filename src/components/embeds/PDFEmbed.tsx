import { useEffect, useRef, useState } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import { ResourceError } from '../common/ResourceError';
import 'react-pdf/dist/esm/Page/AnnotationLayer.css';
import 'react-pdf/dist/esm/Page/TextLayer.css';
import styles from './PDFEmbed.module.css';

// Configure PDF.js worker
pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

interface PDFEmbedProps {
  url: string;
  title: string;
}

export const PDFEmbed = ({ url, title }: PDFEmbedProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const [numPages, setNumPages] = useState<number>(0);
  const [pageNumber, setPageNumber] = useState<number>(1);
  const [hasError, setHasError] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.1 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const onDocumentLoadSuccess = ({ numPages }: { numPages: number }) => {
    setNumPages(numPages);
    setHasError(false);
  };

  const onDocumentLoadError = () => {
    console.error(`Failed to load PDF: ${title}`);
    setHasError(true);
  };

  const handleRetry = () => {
    setHasError(false);
    setIsVisible(false);
    setPageNumber(1);
    setNumPages(0);
    // Trigger re-render to retry loading
    setTimeout(() => setIsVisible(true), 100);
  };

  const goToPrevPage = () => {
    setPageNumber((prev) => Math.max(prev - 1, 1));
  };

  const goToNextPage = () => {
    setPageNumber((prev) => Math.min(prev + 1, numPages));
  };

  if (hasError) {
    const errorMessage = (
      <>
        Failed to load PDF.{' '}
        <a href={url} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-accent-primary)', textDecoration: 'underline' }}>
          Download instead
        </a>
      </>
    );

    return (
      <div ref={containerRef} className={styles.pdfContainer}>
        <ResourceError 
          message={errorMessage}
          onRetry={handleRetry}
        />
      </div>
    );
  }

  return (
    <div ref={containerRef} className={styles.pdfContainer}>
      {isVisible ? (
        <>
          <div className={styles.documentWrapper}>
            <Document
              file={url}
              onLoadSuccess={onDocumentLoadSuccess}
              onLoadError={onDocumentLoadError}
              loading={
                <div className={styles.loading}>Loading PDF...</div>
              }
            >
              <Page
                pageNumber={pageNumber}
                width={Math.min(window.innerWidth - 48, 800)}
                renderTextLayer={true}
                renderAnnotationLayer={true}
              />
            </Document>
          </div>
          {numPages > 0 && (
            <div className={styles.controls}>
              <button
                onClick={goToPrevPage}
                disabled={pageNumber <= 1}
                className={styles.controlButton}
                aria-label="Previous page"
              >
                ← Previous
              </button>
              <span className={styles.pageInfo}>
                Page {pageNumber} of {numPages}
              </span>
              <button
                onClick={goToNextPage}
                disabled={pageNumber >= numPages}
                className={styles.controlButton}
                aria-label="Next page"
              >
                Next →
              </button>
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.downloadButton}
                aria-label={`Download ${title}`}
              >
                Download
              </a>
            </div>
          )}
        </>
      ) : (
        <div className={styles.placeholder} aria-label={`Loading PDF: ${title}`}>
          <span>Loading PDF...</span>
        </div>
      )}
    </div>
  );
};
