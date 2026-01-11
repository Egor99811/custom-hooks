import { useEffect, useRef } from "react";

export function ClickOutside() {
    const target = useRef(null);
    useClickOutside(target, () => console.log('Clicked outside'));
  
    return (
      <div>
        <div ref={target}>Click outside me</div>
        <div>Maybe here?</div>
      </div>
    );
  }

function useClickOutside(target, handler, eventOptions) {
    useEffect(() => {
      const listener = event => {
        if (!target.current || target.current.contains(event.target)) 
          return;
        
        handler();
      };
      document.addEventListener('mousedown', listener, eventOptions)
      document.addEventListener('touchstart', listener, eventOptions);
      return () => {
        document.removeEventListener('mousedown', listener, eventOptions);
        document.removeEventListener('touchstart', listener, eventOptions);
      };
    }, [target, handler, eventOptions]);
}