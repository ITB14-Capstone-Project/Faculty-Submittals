import { useState, useEffect } from 'react';

export const useOpenDocument = () => {
  const [documentPath, setDocumentPath] = useState('');

  useEffect(() => {
    if (!documentPath) return;

    const fileUrl = `${import.meta.env.VITE_APP_BACKEND_URL}/storage/${documentPath}`;
    const fileExtension = documentPath.split('.').pop().toLowerCase();

    if (fileExtension === 'pdf') {
      window.open(fileUrl, '_blank');
    } else {
      alert('Preview not available for this file type. The file will be downloaded.');
      const link = document.createElement('a');
      link.href = fileUrl;
      link.download = documentPath;
      link.click();
    }

    setDocumentPath(''); 
  }, [documentPath]);

  return { setDocumentPath };
};
