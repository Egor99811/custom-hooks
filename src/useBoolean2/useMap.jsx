import { useState, useCallback, Fragment } from "react";

export function MapComponent() {
    const { map, set, setAll, reset, remove } = useMap([['key', '🆕']]);
  
    return (
      <div>
        <button onClick={() => set(String(Date.now()), '📦')}>Add</button>
        <button
          onClick={() =>
            setAll([
              ['hello', '👋'],
              ['data', '📦'],
            ])
          }>
          Set new data
        </button>
        <button onClick={reset}>Reset</button>
        <button onClick={remove('hello')} disabled={!map.get('hello')}>
          Remove "hello"
        </button>
        <pre>
          Map (
          {Array.from(map.entries()).map(([key, value]) => (
            <Fragment key={key}>{`\n  ${key}: ${value}`}</Fragment>
          ))}
          <br />)
        </pre>
      </div>
    );
  }

function useMap(initialEntries) {
    const[map, setMap] = useState(new Map(initialEntries));

    const set = useCallback((key, value) => setMap(map => new Map([...map, [key, value]])), []);
    const setAll = useCallback((entries) => setMap(map => new Map([...map, ...entries])), []);
    const reset = useCallback(() => setMap(new Map()), []);
    const remove = useCallback((key) => () => setMap(map => new Map([...map].filter(([k]) => k !== key))), []);

    return { map, set, setAll, reset, remove };
}