
import React from 'react';
import { motion } from 'framer-motion';

interface CardProps {
    id: number;
    name: string;
    imageUrl: string;
    className?: string;
    active?: boolean;
}

export const Card: React.FC<CardProps> = ({ id, name, imageUrl, className, active }) => {
    return (
        <motion.div
            layout
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: active ? 1.05 : 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className={`
        relative flex flex-col items-center justify-center
        w-48 h-72 rounded-xl shadow-lg border-4 overflow-hidden
        ${active ? 'border-yellow-400 shadow-2xl z-10' : 'border-gray-200 bg-white'}
        ${className}
      `}
            style={{
                background: 'linear-gradient(135deg, #fffcf5 0%, #f7f1e3 100%)'
            }}
        >
            {/* Top Number */}
            <div className="absolute top-2 left-3 text-lg font-bold text-gray-600 z-20 drop-shadow-sm bg-white/70 rounded-full w-8 h-8 flex items-center justify-center opacity-80">
                {id}
            </div>

            {/* Image Area - Expanded */}
            <div className="w-full h-full flex items-center justify-center p-2">
                {imageUrl ? (
                    <img src={imageUrl} alt={name} className="w-full h-full object-fill rounded-lg" />
                ) : (
                    <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center text-4xl">
                        🃏
                    </div>
                )}
            </div>

        </motion.div>
    );
};
