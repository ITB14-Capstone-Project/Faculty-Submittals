import { useState } from 'react';

export const useOpenDocument = () => {
  const [documentPath , setdocumentPath ] = useState('')

    if (documentPath) { 
      const previewLink = `http://127.0.0.1:8000/storage/${documentPath}`;
      window.open(previewLink)
      setdocumentPath('')
    }

  return { setdocumentPath }
};

