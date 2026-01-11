import { useEffect, useRef } from "react";

export function EventListener() {
    const buttonRef = useRef(null);
  
    useEventListener('click', () => console.log('Button clicked'), buttonRef, {
      once: true,
    });
  
    return (
      <div>
        <button ref={buttonRef}>Click me</button>
      </div>
    );
}

function useEventListener(event, handler, ref, options) {
    useEffect(() => {
        if(ref.current == null)
            ref.current = window;
        ref.current.addEventListener(event, handler, options);
        return () => ref.current.removeEventListener(event, handler, options);
    }, [event, handler, ref, options]);
}
