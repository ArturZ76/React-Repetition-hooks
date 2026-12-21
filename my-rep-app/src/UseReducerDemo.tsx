import { useReducer } from 'react';

interface State {
    count: number;
    error: string | null;
}

interface Action {
    type: 'increment' | 'decrement';
}

//useReducer to hook w React, który służy do zarządzania złożonym stanem komponentu za pomocą funkcji redukującej (reducer) 
// oraz wysyłanych akcji, działając podobnie do biblioteki Redux. 
// Sprawdza się znacznie lepiej niż useState, gdy następny stan zależy od poprzedniego 
// lub gdy wiele powiązanych ze sobą wartości aktualizuje się jednocześnie w odpowiedzi na konkretne zdarzenia.

function reducer(state: State, action: Action) {
    const { type } = action;

    switch (type) {
        case 'increment': {
            const newCount = state.count + 1;
            const hasError = newCount > 5;
            return {
                ...state,
                count: hasError ? state.count : newCount,
                error: hasError ? 'Maximum reached' : null,
            };
        }
        case 'decrement': {
            const newCount = state.count - 1;
            const hasError = newCount < 0;
            return {
                ...state,
                count: hasError ? state.count : newCount,
                error: hasError ? 'Minimum reached' : null,
            };
        }
        default:
            return state;
    }
}

export default function UseReducerDemo() {
    const [state, dispatch] = useReducer(reducer, {
        count: 0,
        error: null,
    });

    return (
        <div className='flex flex-col justify-center items-center w-full '>
            <div>Count: {state.count}</div>
            {state.error && <div className='mb-2 text-red-500'>{state.error}</div>}
            <div className='flex flex-row'>
                <button className='mr-2 bg-[#2ECC71] px-2 py-1 rounded' onClick={() => dispatch({ type: 'increment' })}>
                    Increment
                </button>
                <button onClick={() => dispatch({ type: 'decrement' })} className='mr-2 bg-[#E0115F] px-2 py-1 rounded'>Decrement</button>
            </div>

        </div>
    );
}