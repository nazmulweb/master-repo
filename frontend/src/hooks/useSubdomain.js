import { useMemo } from 'react';

export const useSubdomain = () => {
  return useMemo(() => {
    const hostname = window.location.hostname;
    const baseDomain = import.meta.env.VITE_BASE_DOMAIN || 'imageflow.com';

    // Check if it's a subdomain 
    if (!hostname.endsWith(`.${baseDomain}`)) {
      return null;
    }

    const sub = hostname.replace(`.${baseDomain}`, '');
    
    // Ignore common non-tenant subdomains
    if (['app', 'www', 'api'].includes(sub)) {
      return null;
    }

    return sub;
  }, []);
};
