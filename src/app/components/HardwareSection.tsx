import { HardwareType, Hardware } from '../App';
import { HardwareSelector } from './HardwareSelector';
import { HardwareList } from './HardwareList';

interface HardwareSectionProps {
  type: HardwareType;
  hardwareList: Hardware[];
  onAddHardware: (hardware: Omit<Hardware, 'id'>) => void;
  onDelete: (id: string) => void;
  onSelect: (hardware: Hardware) => void;
  selectedId?: string;
}

const descriptions: Record<HardwareType, string> = {
  Controller: '사용할 하드웨어를 선택하고 개수를 지정하세요',
  Camera: '사용할 하드웨어를 선택하고 개수를 지정하세요',
  Light: '사용할 하드웨어를 선택하고 개수를 지정하세요',
  FDC: '사용할 하드웨어를 선택하고 개수를 지정하세요',
  ZoomLens: '사용할 하드웨어를 선택하고 개수를 지정하세요',
  Turret: '사용할 하드웨어를 선택하고 개수를 지정하세요',
};

export const HardwareSection = ({ 
  type, 
  hardwareList, 
  onAddHardware, 
  onDelete, 
  onSelect, 
  selectedId 
}: HardwareSectionProps) => {
  return (
    <div className="bg-card border border-border rounded-[var(--radius-lg)] p-0 flex flex-col flex-1 overflow-hidden">
      <div className="p-[24px] border-b-[0.8px] border-border rounded-t-[var(--radius-lg)] flex-shrink-0">
        <h5>{type}</h5>
        <p className="mt-[6px]" style={{ fontSize: 'var(--text-subtitle2)', color: 'var(--color-gray-500)' }}>{descriptions[type]}</p>
      </div>

      <div className="p-6 flex flex-col gap-6 flex-1 overflow-y-auto">
        <HardwareSelector 
          type={type}
          onAddHardware={onAddHardware}
        />
        
        <HardwareList 
          hardwareList={hardwareList}
          onDelete={onDelete}
          onSelect={onSelect}
          selectedId={selectedId}
        />
      </div>
    </div>
  );
};