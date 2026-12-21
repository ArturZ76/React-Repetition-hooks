import { useActionState } from 'react';

//useActionState (wprowadzony w React 19) to hook, który upraszcza obsługę formularzy i akcji asynchronicznych, 
// automatycznie zarządzając stanem ładowania, wynikiem operacji oraz błędami. 
// Zamiast ręcznie tworzyć kilka stanów (isLoading, error, data) za pomocą useState, 
// podajesz funkcję akcji do useActionState, a hook sam śledzi jej przebieg 
// i przekazuje dane z formularza (FormData) bezpośrednio do tej funkcji.

// 1. Definiujemy typ stanu zwracanego przez akcję
interface FormState {
    status: 'idle' | 'success' | 'error';
    message: string;
}

// 2. Funkcja akcji (może być asynchroniczna, np. strzał do API)
// Pierwszy argument to poprzedni stan, drugi to dane z formularza (FormData)
async function subscribeAction(
    prevState: FormState,
    formData: FormData
): Promise<FormState> {
    const email = formData.get('email') as string;

    // Symulacja zapytania do serwera (1.5 sekundy)
    await new Promise((resolve) => setTimeout(resolve, 1500));

    if (!email || !email.includes('@')) {
        return { status: 'error', message: 'Podaj poprawny adres e-mail.' };
    }

    return {
        status: 'success',
        message: `Zapisano adres ${email} do newslettera!`,
    };
}

export default function NewsletterForm() {
    // 3. Inicjalizacja hooka
    const [state, formAction, isPending] = useActionState<FormState, FormData>(subscribeAction, {
        status: 'idle',
        message: '',
    });

    return (
        <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-xl shadow-md border border-gray-100">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Zapisz się na newsletter</h2>

            {/* 4. Podpinamy formAction bezpośrednio pod action formularza */}
            <form action={formAction} className="space-y-4">
                <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                        Twój e-mail
                    </label>
                    <input
                        id="email"
                        name="email" // Atrybut 'name' jest kluczowy, aby FormData przechwyciło wartość!
                        type="text"
                        placeholder="jan@kowalski.pl"
                        disabled={isPending}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
                    />
                </div>

                <button
                    type="submit"
                    disabled={isPending}
                    className="w-full py-2 px-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition disabled:opacity-50 cursor-pointer"
                >
                    {isPending ? 'Zapisywanie...' : 'Zapisz się'}
                </button>

                {/* 5. Wyświetlanie komunikatu ze stanu */}
                {state.status !== 'idle' && (
                    <p
                        className={`text-sm font-medium p-3 rounded-lg ${state.status === 'error'
                                ? 'bg-red-50 text-red-600'
                                : 'bg-green-50 text-green-600'
                            }`}
                    >
                        {state.message}
                    </p>
                )}
            </form>
        </div>
    );
}