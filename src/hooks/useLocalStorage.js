import { useEffect, useState } from "react";

export function useLocalStorage(key, initialValue = null) {

    const [state, setState] = useState(() => {
    // localStorage.getItem returns the stored string, or null if the key doesn't exist
    const storedValue = localStorage.getItem(key);

    // if something was stored, use it; otherwise fall back to initialValue
    return storedValue !== null ? storedValue : initialValue;
    });

    // whenever key or state changes, write the current state to localStorage
    useEffect(() => {
        localStorage.setItem(key, state);
    }, [key, state]);

    // return state and setter, same shape as useState
    return [state, setState];

}
