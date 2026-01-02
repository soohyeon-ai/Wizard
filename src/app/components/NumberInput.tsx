import svgPaths from '../../imports/svg-yicmfjx049';

interface NumberInputProps {
  value: number;
  onChange: (value: number) => void;
  disabled?: boolean;
}

export const NumberInput = ({ value, onChange, disabled }: NumberInputProps) => {
  const handleIncrement = () => {
    onChange(value + 1);
  };

  const handleDecrement = () => {
    if (value > 0) {
      onChange(value - 1);
    }
  };

  return (
    <div 
      className="h-full relative rounded-[var(--radius-lg)] shrink-0 w-[78px]"
      style={{ backgroundColor: disabled ? 'var(--color-input-background)' : 'var(--color-card)' }}
    >
      <div aria-hidden="true" className="absolute border border-border rounded-[var(--radius-lg)] inset-0 pointer-events-none" />
      <div className="flex items-center justify-between px-2 py-[2px] relative size-full">
        <span 
          style={{ 
            fontSize: 'var(--text-base)', 
            fontWeight: 'var(--font-weight-normal)',
            color: disabled ? 'var(--color-gray-500)' : 'var(--color-foreground)'
          }}
        >
          {value}
        </span>
        <div className="flex flex-col gap-[2px] w-[10px]">
          <button
            onClick={handleIncrement}
            disabled={disabled}
            className="flex items-center justify-center size-[10px] disabled:cursor-not-allowed"
            type="button"
          >
            <div className="rotate-90">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 10">
                <path 
                  d={svgPaths.p29eb7500} 
                  fill={disabled ? '#9E9E9E' : '#424242'} 
                />
              </svg>
            </div>
          </button>
          <button
            onClick={handleDecrement}
            disabled={disabled}
            className="flex items-center justify-center size-[10px] disabled:cursor-not-allowed"
            type="button"
          >
            <div className="rotate-[270deg]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 10">
                <path 
                  d={svgPaths.p29eb7500} 
                  fill={disabled ? '#9E9E9E' : '#424242'} 
                />
              </svg>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};