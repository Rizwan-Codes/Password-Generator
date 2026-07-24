import { useState } from 'react';

export default function ToggleButton() {
    // 1. State to track if toggle is ON (true) or OFF (false)
    const [isOn, setIsOn] = useState(false);

    // 2. Function to flip the state
    const handleToggle = () => {
        setIsOn(!isOn);
    };

    return (
        <div className="flex flex-col items-center justify-center gap-4 p-6">
            {/* Visual Label */}
            <span className="text-lg font-medium text-slate-700">
                Status: {isOn ? '🔴 ON' : '⚫ OFF'}
            </span>

            {/* Pill-style Toggle Switch */}
            <button
                onClick={handleToggle}
                className={`w-14 h-8 flex items-center rounded-full p-1 transition-colors duration-300 ${isOn ? 'bg-green-500 justify-end' : 'bg-gray-300 justify-start'
                    }`}
            >
                {/* Inside Circle Knob */}
                <div className={`w-6 h-6 bg-white rounded-full shadow-md transform transition-transform duration-300 ease-in-out ${isOn ? 'translate-x-6' : 'translate-x-0'
                    }`} />
            </button>
        </div>
    );
}
