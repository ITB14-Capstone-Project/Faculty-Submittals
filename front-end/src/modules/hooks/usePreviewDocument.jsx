import { useState } from 'react';

export const useOpenDocument = () => {
  const [documentPath , setdocumentPath ] = useState('')

    if (documentPath) { 
      const previewLink = `${import.meta.env.VITE_APP_BACKEND_URL}/storage/${documentPath}`;
      window.open(previewLink)
      setdocumentPath('')
    }

  return { setdocumentPath }
};

