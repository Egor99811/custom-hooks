import { useEffect, useRef, useState } from "react";

export function Previous() {
    const [count, setCount] = useState(0);
    const previousCount = usePrevious(count);
  
    return (
      <div>
        <p>current: {count}</p>
        <p>previous: {previousCount}</p>
        <button onClick={() => setCount((count) => count + 1)}>Increase</button>
        <button onClick={() => setCount((count) => count - 1)}>Decrease</button>
      </div>
    );
}

// function usePrevious(value) {
//     const ref = useRef(value);
//     useEffect(() => {
//       ref.current = value;
//     }, [value]);
//     return ref.current;
// }

function usePrevious(value) {
    const [prevValue, setPrevValue] = useState(value);
    const [currentValue, setCurrentValue] = useState(value);
    if(value !== currentValue){
        setPrevValue(currentValue);
        setCurrentValue(value);
    }
    return prevValue;
}