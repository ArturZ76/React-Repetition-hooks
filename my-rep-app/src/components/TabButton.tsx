import { useTransition } from 'react';


interface TabButtonProps {
    title: string;
    onClick: () => void;
    variant?: 'primary' | 'secondary';
}

const TabButton = ({ title, onClick, variant='secondary' }: TabButtonProps) => {
    const [isPending, startTransition] = useTransition();

    const handleClick = () => {
        startTransition(() => {
            onClick();
        });
    };

    if (isPending) {
        return <p className="animate-pulse text-lg font-medium text-blue-600">Loading...</p>;
    }

    return (
        <button onClick={handleClick} className={variant === 'primary' ? 'btn-primary' : 'btn-secondary'}>{title}</button>
    );
};

export default TabButton;