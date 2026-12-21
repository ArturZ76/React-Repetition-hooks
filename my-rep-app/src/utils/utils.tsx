export const initialItems = new Array(29_999_999).fill(0).map((_, i) => {
  return {
    id: i,
    isSelected: i === 29_999_998,
  };
});


export function shuffle<T>(array: T[]): T[] {
  // Tworzymy płytką kopię tablicy, aby nie mutować oryginalnej listy allUsers
  const newArray = [...array];

  for (let i = newArray.length - 1; i > 0; i--) {
    // Losujemy indeks od 0 do i
    const j = Math.floor(Math.random() * (i + 1));
    // Zamieniamy elementy miejscami
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }

  return newArray;
}

//• Brak mutacji (Immutability): W Twoim kodzie wywołujesz shuffle(allUsers). 
// Gdyby funkcja modyfikowała tablicę w miejscu, stan w React mógłby nie wykryć zmiany referencji, a oryginalna kolejność zostałaby bezpowrotnie utracona. Kopia [...array] rozwiązuje ten problem.
//• Typowanie generyczne (<T>): Ponieważ Twój kod korzysta z TypeScripta (widać to po (text: string)), 
// funkcja automatycznie rozpozna, że zwraca string[], zachowując pełne podpowiadanie typów.
//• Prawdziwa losowość: Popularny skrót array.sort(() => Math.random() - 0.5) 
// jest obciążony błędem statystycznym (niektóre kombinacje występują znacznie częściej niż inne). Pętla Fishera-Yatesa daje każdemu ułożeniu identyczne prawdopodobieństwo.
