import { useState, useMemo } from 'react';
import { initialItems } from './utils/utils';



export default function DemoUseMemo() {
    const [count, setCount] = useState(0);
    const [items] = useState(initialItems);

    //useMemo to hook w React, który zapamiętuje wynik kosztownych obliczeń pomiędzy kolejnymi renderowaniami komponentu, 
    // dopóki nie zmienią się jego zależności. 
    // Dzięki temu unika ponownego przeliczania tych samych danych przy każdym odświeżeniu widoku, co poprawia wydajność aplikacji.

    const selectedItem = useMemo(() => items.find((item) => item.isSelected), [items]);

    const selectedItemCount = useMemo(() => items.find((item) => item.id === count), [count]);

    return (
        <div className='flex flex-col justify-center items-center w-full '>
            <div className='flex flex-col items-center'>
                <h1>Count: {count}</h1>
                <h2>Selected Item: {selectedItem?.id}</h2>
                <h2>Selected Item count: {selectedItemCount?.id}</h2>
                <div className='flex flex-row'>
                    <button onClick={() => setCount(count + 1)} className='mr-2 bg-[#E0115F] px-2 py-1 rounded' >
                        Increment
                    </button>
                </div>
            </div>
        </div>
    );
}