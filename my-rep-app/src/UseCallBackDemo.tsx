import { useState, useCallback } from 'react';
import Search from './components/Search';
import { shuffle } from './utils/utils';

const allUsers = [
    'john',
    'alex',
    'george',
    'simon',
    'james',
];

export default function UseCallbackDemo() {

    const [users, setUsers] = useState(allUsers);

    //useCallback to hook w React, który zapamiętuje definicję funkcji pomiędzy kolejnymi renderowaniami komponentu, 
    // dopóki nie zmienią się jej zależności. 
    // Dzięki temu zapobiega niepotrzebnemu tworzeniu tej samej funkcji od nowa 
    // i chroni komponenty podrzędne przed zbędnym ponownym renderowaniem.

    const handleSearch = useCallback((text: string) => {
        console.log(users[0])
        const fileteredUser = allUsers.filter((user) => user.includes(text));
        setUsers(fileteredUser);
    }, [users]);


    return (
        <div className='flex flex-col justify-center items-center w-full '>
            <div className='align-center mb-2 flex'>
                <button onClick={() => setUsers(shuffle(allUsers))}>
                    Shuffle
                </button>

                <Search onChange={handleSearch} />
            </div>
            <ul>
                {users.map((user) => (
                    <li key={user}>{user}</li>
                ))}
            </ul>
        </div>
    );
}