import { useRef, useEffect } from "react";

export function EffectOnce() {
    useEffectOnce(() => {
      console.log('Running effect once on mount');
  
      return () => {
        console.log('Running clean-up of effect on unmount');
      };
    });
  
    return null;
}

function useEffectOnce(effect, deps) {
    const hasMounted = useRef(false);
  
    useEffect(() => {
      if (!hasMounted.current) {
        hasMounted.current = true;
        effect();
      }
    }, deps);
  }