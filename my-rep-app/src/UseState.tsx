import { useState } from 'react';

interface DemoProps { }

export default function Demo({ }: DemoProps) {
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