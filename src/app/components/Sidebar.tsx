import { HardwareType } from '../App';
import svgPaths from '../../imports/svg-6bg28lx5pr';

interface SidebarProps {
  selectedTab: HardwareType;
  onTabChange: (tab: HardwareType) => void;
  onSave: () => void;
}

const Logo = () => (
  <div className="relative shrink-0 size-[28px]">
    <div className="absolute inset-[-7.14%]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="Group 1000004054">
          <g filter="url(#filter0_di_4_948)" id="Rectangle 85">
            <path d={svgPaths.p1d34600} fill="white" />
          </g>
          <g id="Group 65">
            <path d={svgPaths.p2d44a930} fill="#5D25D0" id="m" />
            <path d={svgPaths.p33cf0b00} fill="url(#paint0_linear_4_948)" id="Vector 7" />
          </g>
        </g>
        <defs>
          <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="44.4144" id="filter0_di_4_948" width="32" x="4.25327e-08" y="-12.4144">
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
            <feOffset />
            <feGaussianBlur stdDeviation="1" />
            <feComposite in2="hardAlpha" operator="out" />
            <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.15 0" />
            <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_4_948" />
            <feBlend in="SourceGraphic" in2="effect1_dropShadow_4_948" mode="normal" result="shape" />
            <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
            <feOffset dy="-14.4144" />
            <feGaussianBlur stdDeviation="8.10811" />
            <feComposite in2="hardAlpha" k2="-1" k3="1" operator="arithmetic" />
            <feColorMatrix type="matrix" values="0 0 0 0 0.929167 0 0 0 0 0.964423 0 0 0 0 1 0 0 0 1 0" />
            <feBlend in2="shape" mode="normal" result="effect2_innerShadow_4_948" />
          </filter>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_4_948" x1="21.8298" x2="21.8298" y1="24.0846" y2="10.6761">
            <stop stopColor="#4C19B5" />
            <stop offset="1" stopColor="#210B4F" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  </div>
);

interface NavItemProps {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  onClick: () => void;
}

const NavItem = ({ icon, label, active, onClick }: NavItemProps) => (
  <button
    onClick={onClick}
    className={`flex items-center gap-3 h-11 px-4 py-[10px] rounded-[5px] w-full ${
      active ? 'bg-secondary' : ''
    }`}
  >
    <div className={active ? 'text-primary' : 'text-foreground'}>{icon}</div>
    <span className={active ? 'text-primary' : 'text-foreground'}>{label}</span>
  </button>
);

export const Sidebar = ({ selectedTab, onTabChange, onSave }: SidebarProps) => {
  return (
    <div className="bg-card border border-border rounded-[var(--radius-lg)] w-[237px] flex flex-col">
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-3">
          <Logo />
          <h4>Wizard</h4>
        </div>
      </div>

      <div className="flex-1 p-4 flex flex-col gap-1">
        <NavItem
          icon={
            <svg className="size-5" fill="none" viewBox="0 0 20 20">
              <path d="M10 16.6667V18.3333" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
              <path d="M10 1.66667V3.33333" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
              <path d="M14.1667 16.6667V18.3333" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
              <path d="M14.1667 1.66667V3.33333" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
              <path d="M1.66667 10H3.33333" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
              <path d="M1.66667 14.1667H3.33333" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
              <path d="M1.66667 5.83333H3.33333" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
              <path d="M16.6667 10H18.3333" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
              <path d="M16.6667 14.1667H18.3333" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
              <path d="M16.6667 5.83333H18.3333" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
              <path d="M5.83333 16.6667V18.3333" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
              <path d="M5.83333 1.66667V3.33333" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
              <path d={svgPaths.p2c8a7980} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
              <path d={svgPaths.p23127840} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
            </svg>
          }
          label="Controller"
          active={selectedTab === 'Controller'}
          onClick={() => onTabChange('Controller')}
        />
        
        <NavItem
          icon={
            <svg className="size-5" fill="none" viewBox="0 0 20 20">
              <path d={svgPaths.p18350d00} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
              <path d={svgPaths.p380a7500} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
            </svg>
          }
          label="Camera"
          active={selectedTab === 'Camera'}
          onClick={() => onTabChange('Camera')}
        />
        
        <NavItem
          icon={
            <svg className="size-5" fill="none" viewBox="0 0 20 20">
              <path d={svgPaths.pdf995c0} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
              <path d="M7.5 15H12.5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
              <path d="M8.33333 18.3333H11.6667" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
            </svg>
          }
          label="Light"
          active={selectedTab === 'Light'}
          onClick={() => onTabChange('Light')}
        />
        
        <NavItem
          icon={
            <svg className="size-5" fill="none" viewBox="0 0 20 20">
              <path d={svgPaths.p14d24500} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
              <path d={svgPaths.p25499600} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
            </svg>
          }
          label="FDC"
          active={selectedTab === 'FDC'}
          onClick={() => onTabChange('FDC')}
        />
        
        <NavItem
          icon={
            <svg className="size-5" fill="none" viewBox="0 0 20 20">
              <path d={svgPaths.pcddfd00} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
              <path d="M17.5 17.5L13.875 13.875" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
              <path d="M9.16667 6.66667V11.6667" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
              <path d="M6.66667 9.16667H11.6667" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
            </svg>
          }
          label="ZoomLens"
          active={selectedTab === 'ZoomLens'}
          onClick={() => onTabChange('ZoomLens')}
        />
        
        <NavItem
          icon={
            <svg className="size-5" fill="none" viewBox="0 0 20 20">
              <path d={svgPaths.p331c9d00} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
              <path d={svgPaths.p1dadc080} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
            </svg>
          }
          label="Turret"
          active={selectedTab === 'Turret'}
          onClick={() => onTabChange('Turret')}
        />
      </div>

      <div className="p-[15px] border-t border-border">
        <button 
          onClick={onSave}
          className="w-full h-[34px] bg-primary text-primary-foreground rounded-[var(--radius-md)] px-[17px] py-[7px]"
          style={{ 
            fontSize: 'var(--text-sm)', 
            fontWeight: 'var(--font-weight-medium)' 
          }}
        >
          저장
        </button>
      </div>
    </div>
  );
};