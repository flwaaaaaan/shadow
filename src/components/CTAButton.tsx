import React from 'react';

interface CTAButtonProps {
    label: string;
    onClick: () => void;
    styleType?: 'primary' | 'secondary';
}

const CTAButton: React.FC<CTAButtonProps> = ({ label, onClick, styleType = 'primary' }) => {
    const buttonStyles = styleType === 'primary' 
        ? 'bg-blue-500 text-white hover:bg-blue-600' 
        : 'bg-gray-300 text-black hover:bg-gray-400';

    return (
        <button 
            className={`py-2 px-4 rounded transition duration-300 ${buttonStyles}`} 
            onClick={onClick}
        >
            {label}
        </button>
    );
};

export default CTAButton;