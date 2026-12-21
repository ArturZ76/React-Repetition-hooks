import { useRef } from 'react';

import TextInput, { type TextInputRef } from './components/TextInput';
import Counter, { type CounterRef } from './components/Counter';

//useImperativeHandle to hook w React, który pozwala dostosować 
// i ograniczyć obiekt (uchwyt) udostępniany komponentowi nadrzędnemu przez ref. 
// Zamiast przekazywać rodzicowi dostęp do całego węzła DOM komponentu podrzędnego, 
// możesz wystawić na zewnątrz tylko wybrane metody, na przykład focus() czy reset().

export default function UseImperativeDemo() {
    const inputRef = useRef<TextInputRef>(null);

    const counterRef = useRef<CounterRef>(null);

    return (
        <div className='tutorial'>
            <div className='mb-2'>
                <TextInput ref={inputRef} />
            </div>
            <button onClick={() => inputRef.current?.reset()}>
                Reset From Parent
            </button>
            <div className='mb-2'>
                <Counter ref={counterRef} />
            </div>
            <button onClick={() => counterRef.current?.reset()}>Reset Counter</button>
        </div>
    );
}
