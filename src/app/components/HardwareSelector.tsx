import { useState, useEffect } from 'react';
import { HardwareType, Hardware } from '../App';
import svgPaths from '../../imports/svg-6bg28lx5pr';
import { NumberInput } from './NumberInput';
import { Checkbox } from './Checkbox';

interface HardwareSelectorProps {
  type: HardwareType;
  onAddHardware: (hardware: Omit<Hardware, 'id'>) => void;
}

interface HardwareOption {
  name: string;
  versions: string[];
}

const hardwareOptions: Record<HardwareType, HardwareOption[]> = {
  Controller: [
    { name: 'ACS', versions: ['3.13.10', '3.12.5', '3.11.2'] },
    { name: 'AJIN', versions: ['4.1.6.3', '4.1.5.1', '4.0.2'] },
  ],
  Camera: [
    { name: 'AlliedVision', versions: ['1.8.5', '1.8.4', '1.7.3'] },
    { name: 'Basler', versions: ['6.0.0', '5.2.1', '5.1.0'] },
    { name: 'NIT', versions: ['3.2.0', '3.1.5', '3.0.1'] },
    { name: 'Dalsa', versions: ['8.5.0', '8.4.2', '8.3.1'] },
    { name: 'Matrox', versions: ['10.10', '10.9', '10.8'] },
  ],
  Light: [
    { name: 'ATI2ch', versions: ['1.8.5', '1.8.4', '1.7.3'] },
    { name: 'LvsEn', versions: ['6.0.0', '5.2.1', '5.1.0'] },
    { name: 'LvsPt', versions: ['3.2.0', '3.1.5', '3.0.1'] },
    { name: 'ATI12ch', versions: ['8.5.0', '8.4.2', '8.3.1'] },
    { name: 'ATI4ch', versions: ['10.10', '10.9', '10.8'] },
    { name: 'DawooRGB', versions: ['10.10', '10.9', '10.8'] },
    { name: 'DawooWhite', versions: ['10.10', '10.9', '10.8'] },
    { name: 'KwangwooHaloge', versions: ['10.10', '10.9', '10.8'] },
    { name: 'KwangwooWhite', versions: ['10.10', '10.9', '10.8'] },
    { name: 'RevoxRGB', versions: ['10.10', '10.9', '10.8'] },
  ],
  FDC: [
    { name: 'TK4S', versions: ['1.0.0', '0.9.5', '0.9.0'] },
  ],
  ZoomLens: [
    { name: 'ATI', versions: ['1.0.0', '0.9.5', '0.9.0'] },
    { name: 'QT', versions: ['1.0.0', '0.9.5', '0.9.0'] },
  ],
  Turret: [
    { name: 'Olympus', versions: ['1.0.0', '0.9.5', '0.9.0'] },
    { name: 'Xenax', versions: ['1.0.0', '0.9.5', '0.9.0'] },
  ],
};

const descriptions: Record<HardwareType, string> = {
  Controller: '사용할 하드웨어를 선택하고 개수를 지정하세요',
  Camera: '사용할 하드웨어를 선택하고 개수를 지정하세요',
  Light: '사용할 하드웨어를 선택하고 개수를 지정하세요',
  FDC: '사용할 하드웨어를 선택하고 개수를 지정하세요',
  ZoomLens: '사용할 하드웨어를 선택하고 개수를 지정하세요',
  Turret: '사용할 하드웨어를 선택하고 개수를 지정하세요',
};

export const HardwareSelector = ({ type, onAddHardware }: HardwareSelectorProps) => {
  const options = hardwareOptions[type];
  const [selections, setSelections] = useState<Record<string, { checked: boolean; version: string; quantity: number }>>(() =>
    Object.fromEntries(options.map(opt => [opt.name, { checked: false, version: opt.versions[0], quantity: 0 }]))
  );

  // Reset selections when type changes
  useEffect(() => {
    setSelections(Object.fromEntries(options.map(opt => [opt.name, { checked: false, version: opt.versions[0], quantity: 0 }])));
  }, [type]);

  const handleCheckboxChange = (name: string, checked: boolean) => {
    setSelections(prev => ({
      ...prev,
      [name]: { ...prev[name], checked, quantity: checked ? 1 : 0 }
    }));
  };

  const handleVersionChange = (name: string, version: string) => {
    setSelections(prev => ({
      ...prev,
      [name]: { ...prev[name], version }
    }));
  };

  const handleQuantityChange = (name: string, delta: number) => {
    setSelections(prev => ({
      ...prev,
      [name]: { 
        ...prev[name], 
        quantity: Math.max(0, prev[name].quantity + delta) 
      }
    }));
  };

  const handleAdd = () => {
    Object.entries(selections).forEach(([name, { checked, version, quantity }]) => {
      if (checked && quantity > 0) {
        for (let i = 0; i < quantity; i++) {
          onAddHardware({
            type,
            name,
            version,
            quantity: 1,
          });
          // 각 호출 사이에 약간의 지연을 추가하여 고유한 ID 생성 보장
        }
      }
    });
    // Reset selections
    setSelections(Object.fromEntries(options.map(opt => [opt.name, { checked: false, version: opt.versions[0], quantity: 0 }])));
  };

  return (
    <div className="bg-card border-[0.8px] border-border rounded-[5px] p-6 flex-shrink-0">
      <h5 style={{ fontSize: 'var(--text-h5)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-gray-800)', marginBottom: '24px' }}>하드웨어 선택</h5>
      
      <div className="flex flex-col gap-4 mb-4">
        {options.map(option => {
          const selection = selections[option.name] || { checked: false, version: option.versions[0], quantity: 0 };
          return (
            <div key={option.name} className="flex items-center gap-3">
              <Checkbox
                checked={selection.checked}
                onChange={(checked) => handleCheckboxChange(option.name, checked)}
              />
              <label className="w-[95px]" style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--font-weight-normal)', color: 'var(--color-foreground)' }}>{option.name}</label>
              
              <select
                value={selection.version}
                onChange={(e) => handleVersionChange(option.name, e.target.value)}
                disabled={!selection.checked}
                className="flex-1 h-7 border-[0.8px] border-border rounded-[var(--radius-lg)] px-2.5 py-1 transition-all focus:border-primary focus:outline-none disabled:cursor-not-allowed"
                style={{ 
                  fontSize: 'var(--text-sm)', 
                  fontWeight: 'var(--font-weight-medium)',
                  color: selection.checked ? 'var(--color-foreground)' : 'var(--color-gray-500)',
                  backgroundColor: selection.checked ? 'var(--color-card)' : 'var(--color-input-background)'
                }}
              >
                {option.versions.map(ver => (
                  <option key={ver} value={ver}>{ver}</option>
                ))}
              </select>

              <NumberInput
                value={selection.quantity}
                onChange={(newQuantity) => handleQuantityChange(option.name, newQuantity - selection.quantity)}
                disabled={!selection.checked}
              />
            </div>
          );
        })}
      </div>

      <button
        onClick={handleAdd}
        className="w-full h-[34px] bg-secondary text-secondary-foreground rounded-[var(--radius-md)] flex items-center justify-center gap-2"
        style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--font-weight-medium)' }}
      >
        <svg className="size-4" fill="none" viewBox="0 0 16 16">
          <path d={svgPaths.p34141100} fill="currentColor" />
        </svg>
        <span>확인</span>
      </button>
    </div>
  );
};