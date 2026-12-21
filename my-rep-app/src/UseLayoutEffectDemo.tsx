import {
    useLayoutEffect,
    useState,
} from 'react';


//useLayoutEffect to hook w React działający niemal identycznie jak useEffect, 
// z tą różnicą, że uruchamia się synchronicznie tuż po zaktualizowaniu drzewa DOM, 
// ale jeszcze przed narysowaniem zmian przez przeglądarkę na ekranie. 
// Dzięki temu idealnie nadaje się do precyzyjnego mierzenia wymiarów lub pozycji elementów (np. dymków podpowiedzi) 
// i natychmiastowego korygowania ich wyglądu, zanim użytkownik zdąży zauważyć wizualne „migotanie” interfejsu.

const userIds = [1, 2];

export default function UseLayoutEffectDemo() {
    const [userId, setUserId] = useState(userIds[0]);
    const [isAdmin, setIsAdmin] = useState(false);

    // This artificially slows down rendering
    // let now = performance.now();
    // while (performance.now() - now < 200) {
    //     // Do nothing for a bit...
    // }

    useLayoutEffect(() => {
        setIsAdmin(userId === userIds[0]);
    }, [userId]);

    const handleChange = () => {
        const otherId = userIds.find((id) => id !== userId)!;
        setUserId(otherId);
    };

    console.log(isAdmin)

    return (
        <div className='tutorial-shorts'>
            <p>userId: {userId}</p>
            <p>Admin: {isAdmin ? "true" : "false"}</p>
            <button className='mr-2 bg-[#2ECC71] px-2 py-1 rounded' onClick={handleChange}>Change User</button>
        </div>
    );
};
