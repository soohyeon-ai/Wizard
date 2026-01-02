import { Hardware } from '../App';
import { Trash2 } from 'lucide-react';

interface HardwareListProps {
  hardwareList: Hardware[];
  onDelete: (id: string) => void;
  onSelect: (hardware: Hardware) => void;
  selectedId?: string;
}

export const HardwareList = ({ hardwareList, onDelete, onSelect, selectedId }: HardwareListProps) => {
  if (hardwareList.length === 0) {
    return (
      <div className="bg-card border-[0.8px] border-border rounded-[5px] flex items-center justify-center p-[33px]">
        <p 
          style={{ 
            fontSize: 'var(--text-body2)', 
            fontWeight: 'var(--font-weight-normal)',
            color: 'var(--color-gray-500)'
          }}
        >
          추가된 하드웨어가 없습니다
        </p>
      </div>
    );
  }

  // Group hardware by index
  const groupedHardware = hardwareList.reduce((acc, hardware, index) => {
    const key = `${hardware.name}-${hardware.version}`;
    if (!acc[key]) {
      acc[key] = [];
    }
    acc[key].push({ ...hardware, displayIndex: index + 1 });
    return acc;
  }, {} as Record<string, (Hardware & { displayIndex: number })[]>);

  return (
    <div className="bg-card border-[0.8px] border-border rounded-[5px] flex flex-col flex-shrink-0 overflow-hidden">
      <div className="p-[16px] border-b-[0.8px] border-border flex-shrink-0">
        <div className="flex items-center justify-between">
          <h5 style={{ fontSize: 'var(--text-h5)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-gray-800)' }}>추가된 하드웨어 목록</h5>
          <p style={{ fontSize: 'var(--text-body2)', fontWeight: 'var(--font-weight-normal)', color: 'var(--color-gray-500)' }}>{hardwareList.length}개 항목</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {hardwareList.map((hardware, index) => (
          <div
            key={hardware.id}
            onClick={() => onSelect(hardware)}
            className={`border-b-[0.8px] border-border last:border-b-0 px-6 h-[57px] flex items-center justify-between cursor-pointer transition-colors ${
              selectedId === hardware.id ? 'bg-[#f9f6ff]' : 'hover:bg-muted'
            }`}
          >
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <span className="bg-secondary text-secondary-foreground px-[6px] rounded-[var(--radius-md)]" style={{ fontSize: '10px' }}>
                  #{index + 1}
                </span>
                <span style={{ fontSize: 'var(--text-base)', fontWeight: 'var(--font-weight-medium)', color: 'var(--color-foreground)' }}>
                  ID : {hardware.name}
                </span>
              </div>
              <p style={{ fontSize: 'var(--text-body3)', fontWeight: 'var(--font-weight-normal)', color: 'var(--color-gray-500)' }}>
                Version: {hardware.version}
              </p>
            </div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                onDelete(hardware.id);
              }}
              className="rounded-[4px] p-2 hover:bg-destructive transition-colors"
            >
              <Trash2 className="size-4" color="#9E9E9E" strokeWidth={1.5} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};