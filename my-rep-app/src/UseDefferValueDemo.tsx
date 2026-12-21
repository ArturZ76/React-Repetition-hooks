import {
    useDeferredValue,
    useEffect,
    useState,
} from 'react';

import SlowList from './components/ShowList';

//useDeferredValue to hook w React, który przyjmuje wartość (np. stan lub props) 
// i zwraca jej opóźnioną wersję, pozwalając na odroczenie aktualizacji mniej pilnych elementów interfejsu. 
// Dzięki temu aplikacja najpierw natychmiast obsługuje kluczowe interakcje użytkownika (takie jak wpisywanie tekstu), 
// a ciężkie zadania (np. renderowanie dużej listy wyników) wykonuje w tle bez blokowania ekranu.

export default function UseDeferedValueDemo() {
    const [query, setQuery] = useState('');
    const deferredQuery = useDeferredValue(query);

    useEffect(()=>{
        console.log("Query: ", query);
        console.log("Defered Query:", deferredQuery);
        console.log("------------------------------");
    },[query, deferredQuery])


    return (
        <div className='tutorial'>

            <input
                type='text'
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder='Search...'
            />
            <SlowList text={deferredQuery} />
        </div>
    );
};

