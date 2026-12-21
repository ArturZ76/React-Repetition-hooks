import { createContext, useContext } from 'react';

import { type User } from '../types/user';

export const DashboardContext = createContext<User | undefined>(undefined);

//useContext to hook w React, który pozwala odczytać i subskrybować dane z kontekstu bez konieczności 
// ręcznego przekazywania ich przez propsy na każdym poziomie drzewa komponentów. 
// Dzięki niemu unikasz tzw. prop drillingu i możesz wygodnie współdzielić globalne dane 
// (np. informacje o zalogowanym użytkowniku czy motyw kolorystyczny) w całej aplikacji.


//custom hook który sprawdza czy user ma wartość czy nie i zarządza błędem
export function useUserContext() {
  const user = useContext(DashboardContext);

  if (user === undefined) {
    throw new Error('useUserContext must be used with a DashboardContext');
  }

  return user;
}