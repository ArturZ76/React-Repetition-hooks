import { useEffect, useState } from "react";

export default function DemoUseEffect() {
    const [count, setCount] = useState(0);

    useEffect(() => {
        console.log(`The count is: ${count}`);

        //optional function for clear timeup or else - on unmout component
        return ()=>{
            console.log("I am being cleaned up!!!")
        }
    }, [count])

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