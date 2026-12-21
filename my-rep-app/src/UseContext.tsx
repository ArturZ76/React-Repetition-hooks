import { useState } from 'react';

import { DashboardContext } from '../src/context/context';
import Dashboard from './components/Dashboard';
import { type User } from './types/user';


interface DemoProps {}

//useContext to hook w React, który pozwala odczytać i subskrybować dane z kontekstu bez konieczności 
// ręcznego przekazywania ich przez propsy na każdym poziomie drzewa komponentów. 
// Dzięki niemu unikasz tzw. prop drillingu i możesz wygodnie współdzielić globalne dane 
// (np. informacje o zalogowanym użytkowniku czy motyw kolorystyczny) w całej aplikacji.

export default function UseContexDemo({}: DemoProps) {
  const [user] = useState<User>({
    isSubscribed: true,
    name: 'You',
  });

  return (
    <div>
      <DashboardContext.Provider value={user}>
        <Dashboard />
      </DashboardContext.Provider>
    </div>
  );
}