import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { HardwareSection } from './components/HardwareSection';
import { ConfigPanel } from './components/ConfigPanel';

export type HardwareType = 'Controller' | 'Camera' | 'Light' | 'FDC' | 'ZoomLens' | 'Turret';

export interface Hardware {
  id: string;
  type: HardwareType;
  name: string;
  version: string;
  quantity: number;
  config?: {
    // Controller
    ip?: string;
    port?: string;
    axisCount?: number;
    inputCount?: number;
    outputCount?: number;
    // Camera
    index?: number;
    // Light
    portName?: string;
    // FDC
    fdcType?: string;
    digit?: number;
    min?: number;
    max?: number;
  };
}

export default function App() {
  const [selectedTab, setSelectedTab] = useState<HardwareType>('Controller');
  const [hardwareList, setHardwareList] = useState<Hardware[]>([]);
  const [selectedHardware, setSelectedHardware] = useState<Hardware | null>(null);

  const addHardware = (hardware: Omit<Hardware, 'id'>) => {
    const newHardware: Hardware = {
      ...hardware,
      id: `${hardware.type}-${hardware.name}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    };
    setHardwareList(prev => [...prev, newHardware]);
  };

  const deleteHardware = (id: string) => {
    setHardwareList(hardwareList.filter(h => h.id !== id));
    if (selectedHardware?.id === id) {
      setSelectedHardware(null);
    }
  };

  const updateHardware = (id: string, config: Hardware['config']) => {
    setHardwareList(hardwareList.map(h => 
      h.id === id ? { ...h, config } : h
    ));
    if (selectedHardware?.id === id) {
      setSelectedHardware({ ...selectedHardware, config });
    }
  };

  const handleSave = () => {
    console.log('Saving hardware configuration:', hardwareList);
    alert('설정이 저장되었습니다!');
  };

  return (
    <div className="flex h-screen bg-background p-[14px] gap-[14px]">
      <Sidebar 
        selectedTab={selectedTab}
        onTabChange={setSelectedTab}
        onSave={handleSave}
      />
      
      <HardwareSection 
        type={selectedTab}
        hardwareList={hardwareList.filter(h => h.type === selectedTab)}
        onAddHardware={addHardware}
        onDelete={deleteHardware}
        onSelect={setSelectedHardware}
        selectedId={selectedHardware?.id}
      />

      <ConfigPanel 
        hardware={selectedHardware && selectedHardware.type === selectedTab ? selectedHardware : null}
        onUpdate={(config) => {
          if (selectedHardware) {
            updateHardware(selectedHardware.id, config);
          }
        }}
      />
    </div>
  );
}