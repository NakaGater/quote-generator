"use client";

interface SpinButtonProps {
  onClick: () => void;
  disabled: boolean;
  isSpinning: boolean;
}

export default function SpinButton({
  onClick,
  disabled,
  isSpinning,
}: SpinButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="rounded-full bg-indigo-600 px-8 py-3 text-lg font-semibold text-white shadow-md transition-all hover:bg-indigo-700 hover:shadow-lg active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-indigo-600 disabled:hover:shadow-md disabled:active:scale-100"
    >
      {isSpinning ? "回転中..." : "名言を引く"}
    </button>
  );
}
