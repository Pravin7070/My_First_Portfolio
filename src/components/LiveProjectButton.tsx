import React from 'react';

interface LiveProjectButtonProps {
  label?: string;
  onClick?: () => void;
  className?: string;
}

export const LiveProjectButton: React.FC<LiveProjectButtonProps> = ({
  label = "Live Project",
  onClick,
  className = "",
}) => {
  return (
    <button
      onClick={onClick}
      className={`rounded-full border-2 border-textSoft dark:border-[#D7E2EA] text-textSoft dark:text-[#D7E2EA] font-medium uppercase tracking-widest transition-all duration-200 hover:bg-[#D7E2EA]/10 active:scale-95 flex items-center justify-center ${className} px-8 py-3 sm:px-10 sm:py-3.5 text-sm sm:text-base`}
    >
      {label}
    </button>
  );
};
