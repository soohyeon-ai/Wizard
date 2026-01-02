import svgPaths from '../../imports/svg-yicmfjx049';

interface CheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
}

export const Checkbox = ({ checked, onChange, disabled }: CheckboxProps) => {
  if (checked) {
    return (
      <button
        type="button"
        onClick={() => !disabled && onChange(false)}
        disabled={disabled}
        className="relative shrink-0 size-4"
      >
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
          <g>
            <rect fill="var(--color-primary)" height="15" rx="1.5" stroke="var(--color-accent)" width="15" x="0.5" y="0.5" />
            <path d={svgPaths.p1c828f1} fill="var(--color-secondary)" />
          </g>
        </svg>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={() => !disabled && onChange(true)}
      disabled={disabled}
      className="relative shrink-0 size-4"
    >
      <div className="bg-muted border border-border rounded-[var(--radius-md)] size-full" />
    </button>
  );
};