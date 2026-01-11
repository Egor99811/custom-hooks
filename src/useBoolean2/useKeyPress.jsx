import { useEffect, useRef } from "react";

export function KeyPress() {
    useKeyPress('a', (e) => {
      e.preventDefault();
      console.log('The "a" key was pressed');
    });
  
    return null;
}

function useKeyPress(key, handler, options, target, event = 'keydown') {
    const ref = useRef(target?.current);
    useEffect(() => {
        function keyDown(e) {
            if (e.key === key) handler(e);
        }
        if(target === undefined || target.current == null);
            ref.current = window;
        ref.current.addEventListener(event, keyDown, options);
        return () => ref.current.removeEventListener(event, keyDown, options);
    }, [])
}