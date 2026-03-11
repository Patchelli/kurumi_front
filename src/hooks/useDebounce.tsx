import { useState, useEffect } from 'react';

const useDebounce = <T extends (...args: any[]) => void>(fn: T, delay: number) => {
   const [timeoutId, setTimeoutId] = useState<ReturnType<typeof setTimeout> | null>(null);

   const debouncedFn = (...args: Parameters<T>) => {
      if (timeoutId) {
         clearTimeout(timeoutId);
      }
      setTimeoutId(
         setTimeout(() => {
            fn(...args);
         }, delay),
      );
   };

   useEffect(() => {
      return () => {
         if (timeoutId) {
            clearTimeout(timeoutId);
         }
      };
   }, [timeoutId]);

   return debouncedFn;
};

export default useDebounce;
