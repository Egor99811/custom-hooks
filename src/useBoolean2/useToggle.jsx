import { useState, useCallback } from 'react';

export function Toggle() {
    const [value, toggle, setValue] = useToggle();
  
    return (
      <div>
        <p>Enabled: {value ? 'On' : 'Off'}</p>
        <button onClick={toggle}>Toggle</button>
        <button onClick={() => setValue(true)}>Enable</button>
        <button onClick={() => setValue(false)}>Disable</button>
      </div>
    );
}

function useToggle(initialValue = false) {
    const [value, setValue] = useState(initialValue);
    const toggle = useCallback(() => setValue(value => !value), []);
    return [value, toggle, setValue];
}