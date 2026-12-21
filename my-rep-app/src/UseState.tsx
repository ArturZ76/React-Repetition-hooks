import { useState } from 'react';

interface DemoProps { }

export default function Demo({ }: DemoProps) {

  //useState to podstawowy hook w React, który pozwala dodać i przechowywać lokalny stan (dane) wewnątrz komponentu funkcyjnego. 
  // Zwraca on aktualną wartość stanu oraz funkcję do jej aktualizacji, 
  // której wywołanie automatycznie przerenderowuje komponent, aby wyświetlić nowe dane.
  
  const [count, setCount] = useState(0);

  return (
    <div className='flex flex-col justify-center items-center w-full '>
      <div className='flex flex-col items-center'>
        <h1>Count: {count}</h1>
        <div className='flex flex-row'>
          <button className='mr-2 bg-[#2ECC71] px-2 py-1 rounded' onClick={() => setCount(count - 1)}>
            Decrement
          </button>
          <button onClick={() => setCount(count + 1)} className='mr-2 bg-[#E0115F] px-2 py-1 rounded' >
            Increment
          </button>
        </div>
      </div>
    </div>
  );
}