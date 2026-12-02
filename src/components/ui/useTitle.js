// Sets the browser tab title for each page (helps screen-reader and tab users).
import { useEffect } from 'react';

export function useTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | The Brain Injury Community` : 'The Brain Injury Community';
  }, [title]);
}
