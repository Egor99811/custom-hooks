import { useEffect, useState, useRef } from "react";

export  function Throttle() {
    const [position, setPosition] = useState([0, 0]);
    const throttledPosition = useThrottle(position, 1000);
  
    return (
      <div
        style={{
          position: 'fixed',
          top: throttledPosition[0],
          left: throttledPosition[1],
          width: 50,
          height: 50,
          backgroundColor: 'red',
        }}
        onMouseMove={(e) => setPosition([e.clientY, e.clientX])}
      />
    );
  }

function useThrottle(value, delay = 500) {
    const [throttledValue, setThrottledValue] = useState(value);
    const lastUpdated = useRef(Date.now());

    useEffect(() => {
        if (Date.now() - lastUpdated.current > delay) {
            lastUpdated.current = Date.now();
            setThrottledValue(value)
        }else{
            const timer = setTimeout(() => {
                lastUpdated.current = Date.now();
                setThrottledValue(value)
            }, delay);
            return () => clearTimeout(timer);
        }
    }, [value, delay]);
    return throttledValue;
}