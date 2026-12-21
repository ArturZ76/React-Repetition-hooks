import { useEffect, useRef, useState } from "react";

interface DemoProps {}

//useRef to hook w React, który pozwala przechowywać zmienną wartość pomiędzy kolejnymi renderowaniami 
// bez wywoływania ponownego renderowania komponentu przy jej zmianie. Najczęściej używa się go 
// do bezpośredniego odwoływania się do elementów DOM (np. ustawienia fokusu na polu tekstowym) 
// lub do przechowywania danych roboczych, takich jak identyfikatory timerów.

export  function UseRefDemo({}: DemoProps) {
  const [count, setCount] = useState(0);
  const countRef = useRef(count);

  const handleIncrement = () => {
    setCount(count + 1);
    countRef.current++;

    console.log("State:", count);
    console.log("Ref:", countRef.current);
  };

  return (
    <div >
      Count: {count}
      <button className='mr-2 bg-[#E0115F] px-2 py-1 rounded' onClick={handleIncrement}>Increment</button>
    </div>
  );
}

export default function UseRefDemo2({}: DemoProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  return (
    <div >
      <input ref={inputRef} type="text" placeholder="Type something..." />
    </div>
  );
}