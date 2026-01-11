import { useCallback, useState } from "react";

export function Boolean(initialValue = false) {
    const { value, setTrue, setFalse } = useBoolean();

    const toggle = () => {
      if (value) 
        setFalse();
      else 
        setTrue();
    };
  
    return (
      <div>
        <p>{value ? 'enabled' : 'disabled'}</p>
        <button onClick={toggle}>Toggle</button>
      </div>
    );
  }

function useBoolean() {
    const [value, setValue] = useState(false);
  
    const setTrue = useCallback(() => setValue(true), []);
    const setFalse = useCallback(() => setValue(false), []);
  
    return { value, setTrue, setFalse };
}