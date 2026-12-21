import { useState, useTransition } from 'react';

import AboutTab from './components/AboutTab';
import ContactTab from './components/ContactTab';
import PostTab from './components/PostTab';
import TabButton from './components/TabButton';

type Tab = 'about' | 'posts' | 'contact';


//useTransition to hook w React, który pozwala oznaczyć wybrane aktualizacje stanu jako niepilne (tzw. przejścia), 
// dzięki czemu interfejs użytkownika pozostaje płynny i responsywny podczas ciężkich operacji. 
// Zwraca on flagę informującą o trwającym ładowaniu (isPending) oraz funkcję startTransition, 
// która wykonuje zmianę w tle bez blokowania np. wpisywania tekstu przez użytkownika.

export default function UseTransitionDemo() {
  const [tab, setTab] = useState<Tab>('about');

  const selectTab = (tab: Tab) => {
    setTab(tab);
  };

  return (
    <div className='tutorial'>
      <div className='mb-4 flex flex-row items-center gap-4'>
        <TabButton
          title='About'
          onClick={() => selectTab('about')}
          variant={
            tab === 'about' ? 'primary' : 'secondary'
          }
        />
        <TabButton
          title='Posts'
          onClick={() => selectTab('posts')}
          variant={
            tab === 'posts' ? 'primary' : 'secondary'
          }
        />
        <TabButton
          title='Contact'
          onClick={() => selectTab('contact')}
          variant={
            tab === 'contact' ? 'primary' : 'secondary'
          }
        />
      </div>

      {tab === 'about' && <AboutTab />}
      {tab === 'posts' && <PostTab />}
      {tab === 'contact' && <ContactTab />}
    </div>
  );
};

