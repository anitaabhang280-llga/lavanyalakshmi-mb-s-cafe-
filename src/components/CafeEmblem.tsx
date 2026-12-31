interface CafeEmblemProps {
  size?: 'sm' | 'md' | 'lg';
}

export function CafeEmblem({ size = 'lg' }: CafeEmblemProps) {
  if (size === 'sm') {
    return (
      <span
        className="w-8 h-8 rounded-full bg-surface-container-lowest border border-walnut-brown flex flex-col items-center justify-center shrink-0"
        aria-hidden="true"
      >
        <span className="font-headline font-bold text-cafe-orange leading-none text-[9px]">
          MB&#39;s
        </span>
        <span className="font-marathi text-espresso leading-none text-[6px] font-semibold">
          कॅफे
        </span>
      </span>
    );
  }

  if (size === 'md') {
    return (
      <span
        className="w-9 h-9 rounded-full bg-surface-container-lowest border border-walnut-brown flex flex-col items-center justify-center shrink-0"
        aria-hidden="true"
      >
        <span className="font-headline font-bold text-cafe-orange leading-none text-[10px]">
          MB&#39;s
        </span>
        <span className="font-marathi text-espresso leading-none text-[7px] font-semibold">
          कॅफे
        </span>
      </span>
    );
  }

  return (
    <span
      className="w-10 h-10 rounded-full bg-surface-container-lowest border-2 border-walnut-brown flex flex-col items-center justify-center shrink-0 shadow-sm"
      aria-hidden="true"
    >
      <span className="font-headline font-bold text-cafe-orange leading-none text-xs tracking-tight">
        MB&#39;s
      </span>
      <span className="font-marathi text-espresso leading-none text-[8px] font-semibold">
        — कॅफे —
      </span>
    </span>
  );
}
