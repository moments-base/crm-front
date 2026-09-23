"use client";

import Image from "next/image";

interface Props {
    label: string;
    width?: number;
    height?: number;
    onClick: () => void;
}

export default function CharactorButton({
    label,
    width = 64,
    height = 64,
    onClick,
}: Props) {
    return (
        <button
            type="button"
            onClick={onClick}
            aria-label={label}
            className="group relative flex shrink-0 flex-col items-center select-none cursor-pointer border-none bg-transparent p-0 outline-none focus:outline-none"
        >
            {/* Speech Bubble with floating animation */}
            <div className="absolute -top-6.5 left-1/2 -translate-x-1/2 animate-float whitespace-nowrap rounded-full bg-primary px-2.5 py-0.5 text-[11px] font-semibold text-white shadow-md transition-all duration-200 group-hover:scale-105 group-hover:bg-primary/90">
                {label}
                <span className="absolute left-1/2 top-full -translate-x-1/2 border-4 border-transparent border-t-primary transition-colors group-hover:border-t-primary/90" />
            </div>

            <div
                style={{ width: `${width}px`, height: `${height}px` }}
                className="relative overflow-hidden rounded-full border-2 border-white/90 bg-white shadow-md transition-transform duration-200 group-hover:scale-105 active:scale-95"
            >
                <Image
                    src="/charactor/charator.png"
                    alt="캐릭터"
                    width={width}
                    height={height}
                    className="h-full w-full object-cover scale-110"
                />
            </div>
        </button>
    );
}