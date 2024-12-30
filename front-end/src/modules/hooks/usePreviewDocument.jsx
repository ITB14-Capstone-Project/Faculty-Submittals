import { useState } from 'react';

export const useOpenDocument = () => {
  const [documentPath , setdocumentPath ] = useState('')

    if (documentPath) { 
      const previewLink = 
      // `https://docs.google.com/gview?url=${encodeURIComponent(
    `${import.meta.env.VITE_APP_BACKEND_URL}/storage/${documentPath}`
  // )}&embedded=true`;

      window.open(previewLink)
      setdocumentPath('')
    }

  return { setdocumentPath }
};

//draft -- `${import.meta.env.VITE_APP_BACKEND_URL}/storage/${documentPath}`
