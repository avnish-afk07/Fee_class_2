import { createContext, useReducer } from 'react';

export const CountContext = createContext();

function reducer(state, action) {
    switch (action.type) {
        case 'inc':
            return state + 1;

        case 'dec':
            return state - 1;

        case 'double':
            return state * 2;

        case 'triple':
            return state * 3;

        case 'half':
            return state / 2;

        case 'reset':
            return 0;

        case 'payload':
            return state + action.payload;

        default:
            return state;
    }
}

export function CountProvider({ children }) {
    const [count, dispatch] = useReducer(reducer, 0);

    return (
        <CountContext.Provider value={{ count, dispatch }}>
            {children}
        </CountContext.Provider>
    );
}