import svgPaths from "./svg-qovatbeqxv";

function Heading1() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Heading 2">
      <p className="font-['Pretendard:SemiBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#424242] text-[15px] text-nowrap">Light</p>
    </div>
  );
}

function Paragraph() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Paragraph">
      <p className="font-['Pretendard:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#979797] text-[13px] text-nowrap">사용할 하드웨어를 선택하고 개수를 지정하세요</p>
    </div>
  );
}

function Container() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col gap-[6px] h-[93px] items-start left-0 p-[24px] rounded-tl-[3px] rounded-tr-[3px] top-0 w-[426px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e0e0e0] border-[0px_0px_0.8px] border-solid inset-0 pointer-events-none rounded-tl-[3px] rounded-tr-[3px]" />
      <Heading1 />
      <Paragraph />
    </div>
  );
}

function Heading2() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Heading 3">
      <p className="font-['Pretendard:SemiBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#424242] text-[15px] text-nowrap">하드웨어 선택</p>
    </div>
  );
}

function CheckboxDefault() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Checkbox_default">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Checkbox_default">
          <rect fill="var(--fill-0, #5D25D0)" height="15" id="Rectangle 242" rx="1.5" stroke="var(--stroke-0, #7140D6)" width="15" x="0.5" y="0.5" />
          <path d={svgPaths.p1c828f1} fill="var(--fill-0, #EBE4F9)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Label() {
  return (
    <div className="relative shrink-0 w-[95px]" data-name="Label">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center relative w-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#424242] text-[12px] text-nowrap">ATI2ch</p>
      </div>
    </div>
  );
}

function DropdownArrowGray() {
  return (
    <div className="relative size-[16px]" data-name="dropdown_arrow_gray">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="dropdown_arrow_gray">
          <path d={svgPaths.pdf42d00} fill="var(--fill-0, #9E9E9E)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame() {
  return (
    <div className="bg-white h-[28px] relative rounded-[2px] shrink-0 w-full">
      <div aria-hidden="true" className="absolute border border-[#e0e0e0] border-solid inset-0 pointer-events-none rounded-[2px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[10px] py-[6px] relative size-full">
          <p className="font-['Pretendard:Medium',sans-serif] h-[13.067px] leading-[normal] not-italic relative shrink-0 text-[#424242] text-[12px] w-[38px]">1.8.5</p>
          <div className="flex items-center justify-center relative shrink-0 size-[16px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
            <div className="flex-none rotate-[90deg]">
              <DropdownArrowGray />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ComboboxDefault() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0" data-name="Combobox_default">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <Frame />
      </div>
    </div>
  );
}

function IcBaselineArrowBackIosNew() {
  return (
    <div className="relative size-[10px]" data-name="ic:baseline-arrow-back-ios-new">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 10">
        <g id="ic:baseline-arrow-back-ios-new">
          <path d={svgPaths.p29eb7500} fill="var(--fill-0, #9E9E9E)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame12() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-[10px]">
      <div className="flex items-center justify-center relative shrink-0 size-[10px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          {[...Array(2).keys()].map((_, i) => (
            <IcBaselineArrowBackIosNew key={i} />
          ))}
        </div>
      </div>
      <div className="flex items-center justify-center relative shrink-0 size-[10px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[270deg]" />
      </div>
    </div>
  );
}

function TextboxUpdownButton() {
  return (
    <div className="bg-[#f5f5f5] h-full relative rounded-[3px] shrink-0 w-[78px]" data-name="Textbox_UpdownButton">
      <div aria-hidden="true" className="absolute border border-[#bdbdbd] border-solid inset-0 pointer-events-none rounded-[3px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between px-[8px] py-[2px] relative size-full">
        <p className="font-['Pretendard:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#616161] text-[12px] text-nowrap">1</p>
        <Frame12 />
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex gap-[12px] h-[28px] items-center relative shrink-0 w-[330px]" data-name="Container">
      <CheckboxDefault />
      <Label />
      <ComboboxDefault />
      <TextboxUpdownButton />
    </div>
  );
}

function CheckboxDefault1() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Checkbox_default">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Checkbox_default">
          <rect fill="var(--fill-0, #5D25D0)" height="15" id="Rectangle 242" rx="1.5" stroke="var(--stroke-0, #7140D6)" width="15" x="0.5" y="0.5" />
          <path d={svgPaths.p1c828f1} fill="var(--fill-0, #EBE4F9)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Label1() {
  return (
    <div className="relative shrink-0 w-[95px]" data-name="Label">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center relative w-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#424242] text-[12px] text-nowrap">LvsEn</p>
      </div>
    </div>
  );
}

function DropdownArrowGray1() {
  return (
    <div className="relative size-[16px]" data-name="dropdown_arrow_gray">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="dropdown_arrow_gray">
          <path d={svgPaths.pdf42d00} fill="var(--fill-0, #9E9E9E)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame1() {
  return (
    <div className="bg-white h-[28px] relative rounded-[2px] shrink-0 w-full">
      <div aria-hidden="true" className="absolute border border-[#e0e0e0] border-solid inset-0 pointer-events-none rounded-[2px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[10px] py-[6px] relative size-full">
          <p className="font-['Pretendard:Medium',sans-serif] h-[13.067px] leading-[normal] not-italic relative shrink-0 text-[#424242] text-[12px] w-[38px]">6.0.0</p>
          <div className="flex items-center justify-center relative shrink-0 size-[16px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
            <div className="flex-none rotate-[90deg]">
              <DropdownArrowGray1 />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ComboboxDefault1() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0" data-name="Combobox_default">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <Frame1 />
      </div>
    </div>
  );
}

function IcBaselineArrowBackIosNew1() {
  return (
    <div className="relative size-[10px]" data-name="ic:baseline-arrow-back-ios-new">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 10">
        <g id="ic:baseline-arrow-back-ios-new">
          <path d={svgPaths.p29eb7500} fill="var(--fill-0, #9E9E9E)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame13() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-[10px]">
      <div className="flex items-center justify-center relative shrink-0 size-[10px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          {[...Array(2).keys()].map((_, i) => (
            <IcBaselineArrowBackIosNew1 key={i} />
          ))}
        </div>
      </div>
      <div className="flex items-center justify-center relative shrink-0 size-[10px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[270deg]" />
      </div>
    </div>
  );
}

function TextboxUpdownButton1() {
  return (
    <div className="bg-[#f5f5f5] h-full relative rounded-[3px] shrink-0 w-[78px]" data-name="Textbox_UpdownButton">
      <div aria-hidden="true" className="absolute border border-[#bdbdbd] border-solid inset-0 pointer-events-none rounded-[3px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between px-[8px] py-[2px] relative size-full">
        <p className="font-['Pretendard:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#616161] text-[12px] text-nowrap">1</p>
        <Frame13 />
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex gap-[12px] h-[28px] items-center relative shrink-0 w-[330px]" data-name="Container">
      <CheckboxDefault1 />
      <Label1 />
      <ComboboxDefault1 />
      <TextboxUpdownButton1 />
    </div>
  );
}

function CheckboxDefault2() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Checkbox_default">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <div className="absolute bg-[#fafafa] border border-[#bdbdbd] border-solid inset-0 rounded-[2px]" />
      </div>
    </div>
  );
}

function Label2() {
  return (
    <div className="relative shrink-0 w-[95px]" data-name="Label">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center relative w-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#424242] text-[12px] text-nowrap">LvsPt</p>
      </div>
    </div>
  );
}

function DropdownArrowGray2() {
  return (
    <div className="relative size-[16px]" data-name="dropdown_arrow_gray">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="dropdown_arrow_gray">
          <path d={svgPaths.pdf42d00} fill="var(--fill-0, #BDBDBD)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame2() {
  return (
    <div className="bg-[#f5f5f5] h-[28px] relative rounded-[2px] shrink-0 w-full">
      <div aria-hidden="true" className="absolute border border-[#bdbdbd] border-solid inset-0 pointer-events-none rounded-[2px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[10px] py-[6px] relative size-full">
          <p className="font-['Pretendard:Medium',sans-serif] h-[13.067px] leading-[normal] not-italic relative shrink-0 text-[#9e9e9e] text-[12px] w-[38px]">3.2.0</p>
          <div className="flex items-center justify-center relative shrink-0 size-[16px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
            <div className="flex-none rotate-[90deg]">
              <DropdownArrowGray2 />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ComboboxDefault2() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0" data-name="Combobox_default">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <Frame2 />
      </div>
    </div>
  );
}

function IcBaselineArrowBackIosNew2() {
  return (
    <div className="relative size-[10px]" data-name="ic:baseline-arrow-back-ios-new">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 10">
        <g id="ic:baseline-arrow-back-ios-new">
          <path d={svgPaths.p29eb7500} fill="var(--fill-0, #9E9E9E)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame14() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-[10px]">
      <div className="flex items-center justify-center relative shrink-0 size-[10px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          {[...Array(2).keys()].map((_, i) => (
            <IcBaselineArrowBackIosNew2 key={i} />
          ))}
        </div>
      </div>
      <div className="flex items-center justify-center relative shrink-0 size-[10px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[270deg]" />
      </div>
    </div>
  );
}

function TextboxUpdownButton2() {
  return (
    <div className="bg-[#eee] h-full relative rounded-[3px] shrink-0 w-[78px]" data-name="Textbox_UpdownButton">
      <div aria-hidden="true" className="absolute border border-[#bdbdbd] border-solid inset-0 pointer-events-none rounded-[3px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between px-[8px] py-[2px] relative size-full">
        <p className="font-['Pretendard:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#bdbdbd] text-[12px] text-nowrap">0</p>
        <Frame14 />
      </div>
    </div>
  );
}

function Container3() {
  return (
    <div className="content-stretch flex gap-[12px] h-[28px] items-center relative shrink-0 w-[330px]" data-name="Container">
      <CheckboxDefault2 />
      <Label2 />
      <ComboboxDefault2 />
      <TextboxUpdownButton2 />
    </div>
  );
}

function CheckboxDefault3() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Checkbox_default">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <div className="absolute bg-[#fafafa] border border-[#bdbdbd] border-solid inset-0 rounded-[2px]" />
      </div>
    </div>
  );
}

function Label3() {
  return (
    <div className="relative shrink-0 w-[95px]" data-name="Label">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center relative w-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#424242] text-[12px] text-nowrap">ATI12ch</p>
      </div>
    </div>
  );
}

function DropdownArrowGray3() {
  return (
    <div className="relative size-[16px]" data-name="dropdown_arrow_gray">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="dropdown_arrow_gray">
          <path d={svgPaths.pdf42d00} fill="var(--fill-0, #BDBDBD)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame3() {
  return (
    <div className="bg-[#f5f5f5] h-[28px] relative rounded-[2px] shrink-0 w-full">
      <div aria-hidden="true" className="absolute border border-[#bdbdbd] border-solid inset-0 pointer-events-none rounded-[2px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[10px] py-[6px] relative size-full">
          <p className="font-['Pretendard:Medium',sans-serif] h-[13.067px] leading-[normal] not-italic relative shrink-0 text-[#9e9e9e] text-[12px] w-[38px]">8.5.0</p>
          <div className="flex items-center justify-center relative shrink-0 size-[16px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
            <div className="flex-none rotate-[90deg]">
              <DropdownArrowGray3 />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ComboboxDefault3() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0" data-name="Combobox_default">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <Frame3 />
      </div>
    </div>
  );
}

function IcBaselineArrowBackIosNew3() {
  return (
    <div className="relative size-[10px]" data-name="ic:baseline-arrow-back-ios-new">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 10">
        <g id="ic:baseline-arrow-back-ios-new">
          <path d={svgPaths.p29eb7500} fill="var(--fill-0, #9E9E9E)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame15() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-[10px]">
      <div className="flex items-center justify-center relative shrink-0 size-[10px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          {[...Array(2).keys()].map((_, i) => (
            <IcBaselineArrowBackIosNew3 key={i} />
          ))}
        </div>
      </div>
      <div className="flex items-center justify-center relative shrink-0 size-[10px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[270deg]" />
      </div>
    </div>
  );
}

function TextboxUpdownButton3() {
  return (
    <div className="bg-[#eee] h-full relative rounded-[3px] shrink-0 w-[78px]" data-name="Textbox_UpdownButton">
      <div aria-hidden="true" className="absolute border border-[#bdbdbd] border-solid inset-0 pointer-events-none rounded-[3px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between px-[8px] py-[2px] relative size-full">
        <p className="font-['Pretendard:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#bdbdbd] text-[12px] text-nowrap">0</p>
        <Frame15 />
      </div>
    </div>
  );
}

function Container4() {
  return (
    <div className="content-stretch flex gap-[12px] h-[28px] items-center relative shrink-0 w-[330px]" data-name="Container">
      <CheckboxDefault3 />
      <Label3 />
      <ComboboxDefault3 />
      <TextboxUpdownButton3 />
    </div>
  );
}

function CheckboxDefault4() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Checkbox_default">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <div className="absolute bg-[#fafafa] border border-[#bdbdbd] border-solid inset-0 rounded-[2px]" />
      </div>
    </div>
  );
}

function Label4() {
  return (
    <div className="relative shrink-0 w-[95px]" data-name="Label">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center relative w-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#424242] text-[12px] text-nowrap">ATI4ch</p>
      </div>
    </div>
  );
}

function DropdownArrowGray4() {
  return (
    <div className="relative size-[16px]" data-name="dropdown_arrow_gray">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="dropdown_arrow_gray">
          <path d={svgPaths.pdf42d00} fill="var(--fill-0, #BDBDBD)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame4() {
  return (
    <div className="bg-[#f5f5f5] h-[28px] relative rounded-[2px] shrink-0 w-full">
      <div aria-hidden="true" className="absolute border border-[#bdbdbd] border-solid inset-0 pointer-events-none rounded-[2px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[10px] py-[6px] relative size-full">
          <p className="font-['Pretendard:Medium',sans-serif] h-[13.067px] leading-[normal] not-italic relative shrink-0 text-[#9e9e9e] text-[12px] w-[38px]">10.10</p>
          <div className="flex items-center justify-center relative shrink-0 size-[16px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
            <div className="flex-none rotate-[90deg]">
              <DropdownArrowGray4 />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ComboboxDefault4() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0" data-name="Combobox_default">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <Frame4 />
      </div>
    </div>
  );
}

function IcBaselineArrowBackIosNew4() {
  return (
    <div className="relative size-[10px]" data-name="ic:baseline-arrow-back-ios-new">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 10">
        <g id="ic:baseline-arrow-back-ios-new">
          <path d={svgPaths.p29eb7500} fill="var(--fill-0, #9E9E9E)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame16() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-[10px]">
      <div className="flex items-center justify-center relative shrink-0 size-[10px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          {[...Array(2).keys()].map((_, i) => (
            <IcBaselineArrowBackIosNew4 key={i} />
          ))}
        </div>
      </div>
      <div className="flex items-center justify-center relative shrink-0 size-[10px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[270deg]" />
      </div>
    </div>
  );
}

function TextboxUpdownButton4() {
  return (
    <div className="bg-[#eee] h-full relative rounded-[3px] shrink-0 w-[78px]" data-name="Textbox_UpdownButton">
      <div aria-hidden="true" className="absolute border border-[#bdbdbd] border-solid inset-0 pointer-events-none rounded-[3px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between px-[8px] py-[2px] relative size-full">
        <p className="font-['Pretendard:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#bdbdbd] text-[12px] text-nowrap">0</p>
        <Frame16 />
      </div>
    </div>
  );
}

function Container5() {
  return (
    <div className="content-stretch flex gap-[12px] h-[28px] items-center relative shrink-0 w-[330px]" data-name="Container">
      <CheckboxDefault4 />
      <Label4 />
      <ComboboxDefault4 />
      <TextboxUpdownButton4 />
    </div>
  );
}

function CheckboxDefault5() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Checkbox_default">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <div className="absolute bg-[#fafafa] border border-[#bdbdbd] border-solid inset-0 rounded-[2px]" />
      </div>
    </div>
  );
}

function Label5() {
  return (
    <div className="relative shrink-0 w-[95px]" data-name="Label">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center relative w-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#424242] text-[12px] text-nowrap">DawooRGB</p>
      </div>
    </div>
  );
}

function DropdownArrowGray5() {
  return (
    <div className="relative size-[16px]" data-name="dropdown_arrow_gray">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="dropdown_arrow_gray">
          <path d={svgPaths.pdf42d00} fill="var(--fill-0, #BDBDBD)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame5() {
  return (
    <div className="bg-[#f5f5f5] h-[28px] relative rounded-[2px] shrink-0 w-full">
      <div aria-hidden="true" className="absolute border border-[#bdbdbd] border-solid inset-0 pointer-events-none rounded-[2px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[10px] py-[6px] relative size-full">
          <p className="font-['Pretendard:Medium',sans-serif] h-[13.067px] leading-[normal] not-italic relative shrink-0 text-[#9e9e9e] text-[12px] w-[38px]">10.10</p>
          <div className="flex items-center justify-center relative shrink-0 size-[16px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
            <div className="flex-none rotate-[90deg]">
              <DropdownArrowGray5 />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ComboboxDefault5() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0" data-name="Combobox_default">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <Frame5 />
      </div>
    </div>
  );
}

function IcBaselineArrowBackIosNew5() {
  return (
    <div className="relative size-[10px]" data-name="ic:baseline-arrow-back-ios-new">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 10">
        <g id="ic:baseline-arrow-back-ios-new">
          <path d={svgPaths.p29eb7500} fill="var(--fill-0, #9E9E9E)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame17() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-[10px]">
      <div className="flex items-center justify-center relative shrink-0 size-[10px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          {[...Array(2).keys()].map((_, i) => (
            <IcBaselineArrowBackIosNew5 key={i} />
          ))}
        </div>
      </div>
      <div className="flex items-center justify-center relative shrink-0 size-[10px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[270deg]" />
      </div>
    </div>
  );
}

function TextboxUpdownButton5() {
  return (
    <div className="bg-[#eee] h-full relative rounded-[3px] shrink-0 w-[78px]" data-name="Textbox_UpdownButton">
      <div aria-hidden="true" className="absolute border border-[#bdbdbd] border-solid inset-0 pointer-events-none rounded-[3px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between px-[8px] py-[2px] relative size-full">
        <p className="font-['Pretendard:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#bdbdbd] text-[12px] text-nowrap">0</p>
        <Frame17 />
      </div>
    </div>
  );
}

function Container6() {
  return (
    <div className="content-stretch flex gap-[12px] h-[28px] items-center relative shrink-0 w-[330px]" data-name="Container">
      <CheckboxDefault5 />
      <Label5 />
      <ComboboxDefault5 />
      <TextboxUpdownButton5 />
    </div>
  );
}

function CheckboxDefault6() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Checkbox_default">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <div className="absolute bg-[#fafafa] border border-[#bdbdbd] border-solid inset-0 rounded-[2px]" />
      </div>
    </div>
  );
}

function Label6() {
  return (
    <div className="relative shrink-0 w-[95px]" data-name="Label">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center relative w-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#424242] text-[12px] text-nowrap">DawooWhite</p>
      </div>
    </div>
  );
}

function DropdownArrowGray6() {
  return (
    <div className="relative size-[16px]" data-name="dropdown_arrow_gray">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="dropdown_arrow_gray">
          <path d={svgPaths.pdf42d00} fill="var(--fill-0, #BDBDBD)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame6() {
  return (
    <div className="bg-[#f5f5f5] h-[28px] relative rounded-[2px] shrink-0 w-full">
      <div aria-hidden="true" className="absolute border border-[#bdbdbd] border-solid inset-0 pointer-events-none rounded-[2px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[10px] py-[6px] relative size-full">
          <p className="font-['Pretendard:Medium',sans-serif] h-[13.067px] leading-[normal] not-italic relative shrink-0 text-[#9e9e9e] text-[12px] w-[38px]">10.10</p>
          <div className="flex items-center justify-center relative shrink-0 size-[16px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
            <div className="flex-none rotate-[90deg]">
              <DropdownArrowGray6 />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ComboboxDefault6() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0" data-name="Combobox_default">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <Frame6 />
      </div>
    </div>
  );
}

function IcBaselineArrowBackIosNew6() {
  return (
    <div className="relative size-[10px]" data-name="ic:baseline-arrow-back-ios-new">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 10">
        <g id="ic:baseline-arrow-back-ios-new">
          <path d={svgPaths.p29eb7500} fill="var(--fill-0, #9E9E9E)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame18() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-[10px]">
      <div className="flex items-center justify-center relative shrink-0 size-[10px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          {[...Array(2).keys()].map((_, i) => (
            <IcBaselineArrowBackIosNew6 key={i} />
          ))}
        </div>
      </div>
      <div className="flex items-center justify-center relative shrink-0 size-[10px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[270deg]" />
      </div>
    </div>
  );
}

function TextboxUpdownButton6() {
  return (
    <div className="bg-[#eee] h-full relative rounded-[3px] shrink-0 w-[78px]" data-name="Textbox_UpdownButton">
      <div aria-hidden="true" className="absolute border border-[#bdbdbd] border-solid inset-0 pointer-events-none rounded-[3px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between px-[8px] py-[2px] relative size-full">
        <p className="font-['Pretendard:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#bdbdbd] text-[12px] text-nowrap">0</p>
        <Frame18 />
      </div>
    </div>
  );
}

function Container7() {
  return (
    <div className="content-stretch flex gap-[12px] h-[28px] items-center relative shrink-0 w-[330px]" data-name="Container">
      <CheckboxDefault6 />
      <Label6 />
      <ComboboxDefault6 />
      <TextboxUpdownButton6 />
    </div>
  );
}

function CheckboxDefault7() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Checkbox_default">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <div className="absolute bg-[#fafafa] border border-[#bdbdbd] border-solid inset-0 rounded-[2px]" />
      </div>
    </div>
  );
}

function Label7() {
  return (
    <div className="relative shrink-0 w-[95px]" data-name="Label">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center overflow-clip relative rounded-[inherit] w-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#424242] text-[12px] text-nowrap">KwangwooHaloge</p>
      </div>
    </div>
  );
}

function DropdownArrowGray7() {
  return (
    <div className="relative size-[16px]" data-name="dropdown_arrow_gray">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="dropdown_arrow_gray">
          <path d={svgPaths.pdf42d00} fill="var(--fill-0, #BDBDBD)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame7() {
  return (
    <div className="bg-[#f5f5f5] h-[28px] relative rounded-[2px] shrink-0 w-full">
      <div aria-hidden="true" className="absolute border border-[#bdbdbd] border-solid inset-0 pointer-events-none rounded-[2px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[10px] py-[6px] relative size-full">
          <p className="font-['Pretendard:Medium',sans-serif] h-[13.067px] leading-[normal] not-italic relative shrink-0 text-[#9e9e9e] text-[12px] w-[38px]">10.10</p>
          <div className="flex items-center justify-center relative shrink-0 size-[16px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
            <div className="flex-none rotate-[90deg]">
              <DropdownArrowGray7 />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ComboboxDefault7() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0" data-name="Combobox_default">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <Frame7 />
      </div>
    </div>
  );
}

function IcBaselineArrowBackIosNew7() {
  return (
    <div className="relative size-[10px]" data-name="ic:baseline-arrow-back-ios-new">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 10">
        <g id="ic:baseline-arrow-back-ios-new">
          <path d={svgPaths.p29eb7500} fill="var(--fill-0, #9E9E9E)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame19() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-[10px]">
      <div className="flex items-center justify-center relative shrink-0 size-[10px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          {[...Array(2).keys()].map((_, i) => (
            <IcBaselineArrowBackIosNew7 key={i} />
          ))}
        </div>
      </div>
      <div className="flex items-center justify-center relative shrink-0 size-[10px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[270deg]" />
      </div>
    </div>
  );
}

function TextboxUpdownButton7() {
  return (
    <div className="bg-[#eee] h-full relative rounded-[3px] shrink-0 w-[78px]" data-name="Textbox_UpdownButton">
      <div aria-hidden="true" className="absolute border border-[#bdbdbd] border-solid inset-0 pointer-events-none rounded-[3px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between px-[8px] py-[2px] relative size-full">
        <p className="font-['Pretendard:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#bdbdbd] text-[12px] text-nowrap">0</p>
        <Frame19 />
      </div>
    </div>
  );
}

function Container8() {
  return (
    <div className="content-stretch flex gap-[12px] h-[28px] items-center relative shrink-0 w-[330px]" data-name="Container">
      <CheckboxDefault7 />
      <Label7 />
      <ComboboxDefault7 />
      <TextboxUpdownButton7 />
    </div>
  );
}

function CheckboxDefault8() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Checkbox_default">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <div className="absolute bg-[#fafafa] border border-[#bdbdbd] border-solid inset-0 rounded-[2px]" />
      </div>
    </div>
  );
}

function Label8() {
  return (
    <div className="relative shrink-0 w-[95px]" data-name="Label">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center overflow-clip relative rounded-[inherit] w-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#424242] text-[12px] text-nowrap">KwangwooWhite</p>
      </div>
    </div>
  );
}

function DropdownArrowGray8() {
  return (
    <div className="relative size-[16px]" data-name="dropdown_arrow_gray">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="dropdown_arrow_gray">
          <path d={svgPaths.pdf42d00} fill="var(--fill-0, #BDBDBD)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame8() {
  return (
    <div className="bg-[#f5f5f5] h-[28px] relative rounded-[2px] shrink-0 w-full">
      <div aria-hidden="true" className="absolute border border-[#bdbdbd] border-solid inset-0 pointer-events-none rounded-[2px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[10px] py-[6px] relative size-full">
          <p className="font-['Pretendard:Medium',sans-serif] h-[13.067px] leading-[normal] not-italic relative shrink-0 text-[#9e9e9e] text-[12px] w-[38px]">10.10</p>
          <div className="flex items-center justify-center relative shrink-0 size-[16px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
            <div className="flex-none rotate-[90deg]">
              <DropdownArrowGray8 />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ComboboxDefault8() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0" data-name="Combobox_default">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <Frame8 />
      </div>
    </div>
  );
}

function IcBaselineArrowBackIosNew8() {
  return (
    <div className="relative size-[10px]" data-name="ic:baseline-arrow-back-ios-new">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 10">
        <g id="ic:baseline-arrow-back-ios-new">
          <path d={svgPaths.p29eb7500} fill="var(--fill-0, #9E9E9E)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame20() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-[10px]">
      <div className="flex items-center justify-center relative shrink-0 size-[10px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          {[...Array(2).keys()].map((_, i) => (
            <IcBaselineArrowBackIosNew8 key={i} />
          ))}
        </div>
      </div>
      <div className="flex items-center justify-center relative shrink-0 size-[10px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[270deg]" />
      </div>
    </div>
  );
}

function TextboxUpdownButton8() {
  return (
    <div className="bg-[#eee] h-full relative rounded-[3px] shrink-0 w-[78px]" data-name="Textbox_UpdownButton">
      <div aria-hidden="true" className="absolute border border-[#bdbdbd] border-solid inset-0 pointer-events-none rounded-[3px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between px-[8px] py-[2px] relative size-full">
        <p className="font-['Pretendard:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#bdbdbd] text-[12px] text-nowrap">0</p>
        <Frame20 />
      </div>
    </div>
  );
}

function Container9() {
  return (
    <div className="content-stretch flex gap-[12px] h-[28px] items-center relative shrink-0 w-[330px]" data-name="Container">
      <CheckboxDefault8 />
      <Label8 />
      <ComboboxDefault8 />
      <TextboxUpdownButton8 />
    </div>
  );
}

function CheckboxDefault9() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Checkbox_default">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <div className="absolute bg-[#fafafa] border border-[#bdbdbd] border-solid inset-0 rounded-[2px]" />
      </div>
    </div>
  );
}

function Label9() {
  return (
    <div className="relative shrink-0 w-[95px]" data-name="Label">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center overflow-clip relative rounded-[inherit] w-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#424242] text-[12px] text-nowrap">RevoxRGB</p>
      </div>
    </div>
  );
}

function DropdownArrowGray9() {
  return (
    <div className="relative size-[16px]" data-name="dropdown_arrow_gray">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="dropdown_arrow_gray">
          <path d={svgPaths.pdf42d00} fill="var(--fill-0, #BDBDBD)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame9() {
  return (
    <div className="bg-[#f5f5f5] h-[28px] relative rounded-[2px] shrink-0 w-full">
      <div aria-hidden="true" className="absolute border border-[#bdbdbd] border-solid inset-0 pointer-events-none rounded-[2px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[10px] py-[6px] relative size-full">
          <p className="font-['Pretendard:Medium',sans-serif] h-[13.067px] leading-[normal] not-italic relative shrink-0 text-[#9e9e9e] text-[12px] w-[38px]">10.10</p>
          <div className="flex items-center justify-center relative shrink-0 size-[16px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
            <div className="flex-none rotate-[90deg]">
              <DropdownArrowGray9 />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ComboboxDefault9() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0" data-name="Combobox_default">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <Frame9 />
      </div>
    </div>
  );
}

function IcBaselineArrowBackIosNew9() {
  return (
    <div className="relative size-[10px]" data-name="ic:baseline-arrow-back-ios-new">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 10">
        <g id="ic:baseline-arrow-back-ios-new">
          <path d={svgPaths.p29eb7500} fill="var(--fill-0, #9E9E9E)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame21() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-[10px]">
      <div className="flex items-center justify-center relative shrink-0 size-[10px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          {[...Array(2).keys()].map((_, i) => (
            <IcBaselineArrowBackIosNew9 key={i} />
          ))}
        </div>
      </div>
      <div className="flex items-center justify-center relative shrink-0 size-[10px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[270deg]" />
      </div>
    </div>
  );
}

function TextboxUpdownButton9() {
  return (
    <div className="bg-[#eee] h-full relative rounded-[3px] shrink-0 w-[78px]" data-name="Textbox_UpdownButton">
      <div aria-hidden="true" className="absolute border border-[#bdbdbd] border-solid inset-0 pointer-events-none rounded-[3px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between px-[8px] py-[2px] relative size-full">
        <p className="font-['Pretendard:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#bdbdbd] text-[12px] text-nowrap">0</p>
        <Frame21 />
      </div>
    </div>
  );
}

function Container10() {
  return (
    <div className="content-stretch flex gap-[12px] h-[28px] items-center relative shrink-0 w-[330px]" data-name="Container">
      <CheckboxDefault9 />
      <Label9 />
      <ComboboxDefault9 />
      <TextboxUpdownButton9 />
    </div>
  );
}

function CheckboxDefault10() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Checkbox_default">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <div className="absolute bg-[#fafafa] border border-[#bdbdbd] border-solid inset-0 rounded-[2px]" />
      </div>
    </div>
  );
}

function Label10() {
  return (
    <div className="relative shrink-0 w-[95px]" data-name="Label">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center overflow-clip relative rounded-[inherit] w-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#424242] text-[12px] text-nowrap">RevoxWhite</p>
      </div>
    </div>
  );
}

function DropdownArrowGray10() {
  return (
    <div className="relative size-[16px]" data-name="dropdown_arrow_gray">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="dropdown_arrow_gray">
          <path d={svgPaths.pdf42d00} fill="var(--fill-0, #BDBDBD)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame10() {
  return (
    <div className="bg-[#f5f5f5] h-[28px] relative rounded-[2px] shrink-0 w-full">
      <div aria-hidden="true" className="absolute border border-[#bdbdbd] border-solid inset-0 pointer-events-none rounded-[2px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[10px] py-[6px] relative size-full">
          <p className="font-['Pretendard:Medium',sans-serif] h-[13.067px] leading-[normal] not-italic relative shrink-0 text-[#9e9e9e] text-[12px] w-[38px]">10.10</p>
          <div className="flex items-center justify-center relative shrink-0 size-[16px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
            <div className="flex-none rotate-[90deg]">
              <DropdownArrowGray10 />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ComboboxDefault10() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0" data-name="Combobox_default">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <Frame10 />
      </div>
    </div>
  );
}

function IcBaselineArrowBackIosNew10() {
  return (
    <div className="relative size-[10px]" data-name="ic:baseline-arrow-back-ios-new">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 10">
        <g id="ic:baseline-arrow-back-ios-new">
          <path d={svgPaths.p29eb7500} fill="var(--fill-0, #9E9E9E)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame22() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-[10px]">
      <div className="flex items-center justify-center relative shrink-0 size-[10px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          {[...Array(2).keys()].map((_, i) => (
            <IcBaselineArrowBackIosNew10 key={i} />
          ))}
        </div>
      </div>
      <div className="flex items-center justify-center relative shrink-0 size-[10px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[270deg]" />
      </div>
    </div>
  );
}

function TextboxUpdownButton10() {
  return (
    <div className="bg-[#eee] h-full relative rounded-[3px] shrink-0 w-[78px]" data-name="Textbox_UpdownButton">
      <div aria-hidden="true" className="absolute border border-[#bdbdbd] border-solid inset-0 pointer-events-none rounded-[3px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between px-[8px] py-[2px] relative size-full">
        <p className="font-['Pretendard:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#bdbdbd] text-[12px] text-nowrap">0</p>
        <Frame22 />
      </div>
    </div>
  );
}

function Container11() {
  return (
    <div className="content-stretch flex gap-[12px] h-[28px] items-center relative shrink-0 w-[330px]" data-name="Container">
      <CheckboxDefault10 />
      <Label10 />
      <ComboboxDefault10 />
      <TextboxUpdownButton10 />
    </div>
  );
}

function IcBaselinePlus() {
  return (
    <div className="[grid-area:1_/_1] ml-0 mt-0 relative size-[16px]" data-name="ic:baseline-plus">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="ic:baseline-plus">
          <path d={svgPaths.p34141100} fill="var(--fill-0, #855CDC)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group1() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
      <IcBaselinePlus />
    </div>
  );
}

function ButtonPinkIcon() {
  return (
    <div className="bg-[#f4efff] h-[34px] relative rounded-[2px] shrink-0 w-full" data-name="Button_pink_icon">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex gap-[8px] items-center justify-center px-[10px] py-[7px] relative size-full">
          <Group1 />
          <p className="font-['Pretendard:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#855cdc] text-[12px] text-center text-nowrap">확인</p>
        </div>
      </div>
    </div>
  );
}

function Frame27() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] h-[518px] items-start relative shrink-0 w-full">
      <Container1 />
      <Container2 />
      <Container3 />
      <Container4 />
      <Container5 />
      <Container6 />
      <Container7 />
      <Container8 />
      <Container9 />
      <Container10 />
      <Container11 />
      <ButtonPinkIcon />
    </div>
  );
}

function HardwareSelector() {
  return (
    <div className="bg-white relative rounded-[5px] shrink-0 w-full" data-name="HardwareSelector">
      <div aria-hidden="true" className="absolute border-[#e0e0e0] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <div className="size-full">
        <div className="content-stretch flex flex-col gap-[16px] items-start p-[24px] relative w-full">
          <Heading2 />
          <Frame27 />
        </div>
      </div>
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="basis-0 content-stretch flex grow items-center justify-end min-h-px min-w-px relative shrink-0" data-name="Paragraph">
      <p className="font-['Arial:Regular','Noto_Sans_KR:Regular',sans-serif] leading-[15px] relative shrink-0 text-[#9e9e9e] text-[10px] text-nowrap" style={{ fontVariationSettings: "'wght' 400" }}>
        5개 항목
      </p>
    </div>
  );
}

function Heading3() {
  return (
    <div className="content-stretch flex gap-[10px] items-center relative shrink-0 w-full" data-name="Heading 3">
      <p className="font-['Pretendard:SemiBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#424242] text-[15px] text-nowrap">추가된 하드웨어 목록</p>
      <Paragraph1 />
    </div>
  );
}

function Container12() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-px p-[16px] top-px w-[377px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e0e0e0] border-[0px_0px_0.8px] border-solid inset-0 pointer-events-none" />
      <Heading3 />
    </div>
  );
}

function Text() {
  return (
    <div className="bg-[#ebe4f9] h-full relative rounded-[2px] shrink-0" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex h-full items-center justify-center px-[6px] py-0 relative">
        <p className="font-['Pretendard:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#7140d6] text-[10px] text-nowrap">#1</p>
      </div>
    </div>
  );
}

function Text1() {
  return (
    <div className="h-[18px] relative shrink-0 w-[48px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Pretendard:Medium',sans-serif] leading-[normal] left-0 not-italic text-[#424242] text-[13px] text-nowrap top-px">ID : ATI2ch</p>
      </div>
    </div>
  );
}

function Container13() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center self-stretch">
        <Text />
      </div>
      <Text1 />
    </div>
  );
}

function Paragraph2() {
  return (
    <div className="h-[15px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Pretendard:Regular',sans-serif] leading-[normal] left-0 not-italic text-[#979797] text-[10px] text-nowrap top-[0.9px]">Version: 1.0.0</p>
    </div>
  );
}

function Container14() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start relative w-full">
        <Container13 />
        <Paragraph2 />
      </div>
    </div>
  );
}

function Icon() {
  return (
    <div className="h-[16px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[45.83%_58.33%_29.17%_41.67%]" data-name="Vector">
        <div className="absolute inset-[-16.67%_-0.67px]" style={{ "--stroke-0": "rgba(158, 158, 158, 1)" } as React.CSSProperties}>
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1.33333 5.33333">
            <path d="M0.666667 0.666667V4.66667" id="Vector" stroke="var(--stroke-0, #9E9E9E)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[45.83%_41.67%_29.17%_58.33%]" data-name="Vector">
        <div className="absolute inset-[-16.67%_-0.67px]" style={{ "--stroke-0": "rgba(158, 158, 158, 1)" } as React.CSSProperties}>
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1.33333 5.33333">
            <path d="M0.666667 0.666667V4.66667" id="Vector" stroke="var(--stroke-0, #9E9E9E)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-[8.33%] left-[20.83%] right-[20.83%] top-1/4" data-name="Vector">
        <div className="absolute inset-[-6.25%_-7.14%]" style={{ "--stroke-0": "rgba(158, 158, 158, 1)" } as React.CSSProperties}>
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.6667 12">
            <path d={svgPaths.p3f1e40} id="Vector" stroke="var(--stroke-0, #9E9E9E)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-3/4 left-[12.5%] right-[12.5%] top-1/4" data-name="Vector">
        <div className="absolute inset-[-0.67px_-5.56%]" style={{ "--stroke-0": "rgba(158, 158, 158, 1)" } as React.CSSProperties}>
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 1.33333">
            <path d="M0.666667 0.666667H12.6667" id="Vector" stroke="var(--stroke-0, #9E9E9E)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-3/4 left-[33.33%] right-[33.33%] top-[8.33%]" data-name="Vector">
        <div className="absolute inset-[-25%_-12.5%]" style={{ "--stroke-0": "rgba(158, 158, 158, 1)" } as React.CSSProperties}>
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.66667 4">
            <path d={svgPaths.p3a97aa70} id="Vector" stroke="var(--stroke-0, #9E9E9E)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Button() {
  return (
    <div className="relative rounded-[4px] shrink-0 size-[32px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-0 pt-[8px] px-[8px] relative size-full">
        <Icon />
      </div>
    </div>
  );
}

function Container15() {
  return (
    <div className="h-[57px] relative shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e0e0e0] border-[0px_0px_0.8px] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pb-[0.8px] pt-0 px-[16px] relative size-full">
          <Container14 />
          <Button />
        </div>
      </div>
    </div>
  );
}

function Text2() {
  return (
    <div className="bg-[#ebe4f9] h-full relative rounded-[2px] shrink-0" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex h-full items-center justify-center px-[6px] py-0 relative">
        <p className="font-['Pretendard:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#7140d6] text-[10px] text-nowrap">#1</p>
      </div>
    </div>
  );
}

function Text3() {
  return (
    <div className="h-[18px] relative shrink-0 w-[48px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Pretendard:Medium',sans-serif] leading-[normal] left-0 not-italic text-[#424242] text-[13px] text-nowrap top-px">LvsEn</p>
      </div>
    </div>
  );
}

function Container16() {
  return (
    <div className="content-stretch flex gap-[8px] h-[19px] items-center relative shrink-0 w-full" data-name="Container">
      <Text2 />
      <Text3 />
    </div>
  );
}

function Paragraph3() {
  return (
    <div className="h-[15px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Pretendard:Regular',sans-serif] leading-[normal] left-0 not-italic text-[#979797] text-[10px] text-nowrap top-[1.9px]">Version: 1.0.0</p>
    </div>
  );
}

function Container17() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start relative w-full">
        <Container16 />
        <Paragraph3 />
      </div>
    </div>
  );
}

function Icon1() {
  return (
    <div className="h-[16px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[45.83%_58.33%_29.17%_41.67%]" data-name="Vector">
        <div className="absolute inset-[-16.67%_-0.67px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1.33333 5.33333">
            <path d="M0.666667 0.666667V4.66667" id="Vector" stroke="var(--stroke-0, #979797)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[45.83%_41.67%_29.17%_58.33%]" data-name="Vector">
        <div className="absolute inset-[-16.67%_-0.67px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1.33333 5.33333">
            <path d="M0.666667 0.666667V4.66667" id="Vector" stroke="var(--stroke-0, #979797)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-[8.33%] left-[20.83%] right-[20.83%] top-1/4" data-name="Vector">
        <div className="absolute inset-[-6.25%_-7.14%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.6667 12">
            <path d={svgPaths.p3f1e40} id="Vector" stroke="var(--stroke-0, #979797)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-3/4 left-[12.5%] right-[12.5%] top-1/4" data-name="Vector">
        <div className="absolute inset-[-0.67px_-5.56%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 1.33333">
            <path d="M0.666667 0.666667H12.6667" id="Vector" stroke="var(--stroke-0, #979797)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-3/4 left-[33.33%] right-[33.33%] top-[8.33%]" data-name="Vector">
        <div className="absolute inset-[-25%_-12.5%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.66667 4">
            <path d={svgPaths.p3a97aa70} id="Vector" stroke="var(--stroke-0, #979797)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Button1() {
  return (
    <div className="relative rounded-[4px] shrink-0 size-[32px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-0 pt-[8px] px-[8px] relative size-full">
        <Icon1 />
      </div>
    </div>
  );
}

function Container18() {
  return (
    <div className="bg-[#f9f6ff] content-stretch flex h-[57px] items-center justify-between pb-[0.8px] pt-0 px-[16px] relative shrink-0 w-[376px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e0e0e0] border-[0px_0px_0.8px] border-solid inset-0 pointer-events-none" />
      <Container17 />
      <Button1 />
    </div>
  );
}

function Container19() {
  return (
    <div className="absolute content-stretch flex flex-col h-[199px] items-start left-px overflow-x-clip overflow-y-auto top-[51px] w-[377px]" data-name="Container">
      <Container15 />
      <Container18 />
    </div>
  );
}

function HardwareList() {
  return (
    <div className="bg-white h-[250px] relative rounded-[5px] shrink-0 w-full" data-name="HardwareList">
      <div aria-hidden="true" className="absolute border-[#e0e0e0] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <Container12 />
      <Container19 />
    </div>
  );
}

function Container20() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] h-[475px] items-start overflow-x-clip overflow-y-auto relative shrink-0 w-full" data-name="Container">
      <HardwareSelector />
      <HardwareList />
    </div>
  );
}

function Container21() {
  return (
    <div className="absolute content-stretch flex flex-col h-[523px] items-start left-[calc(50%+1px)] pb-0 pt-[24px] px-[24px] top-[93px] translate-x-[-50%] w-[426px]" data-name="Container">
      <Container20 />
    </div>
  );
}

function Container22() {
  return (
    <div className="absolute bg-white border border-[#e0e0e0] border-solid h-[617px] left-[265px] rounded-[3px] top-[14px] w-[428px]" data-name="Container">
      <Container />
      <Container21 />
    </div>
  );
}

function Heading4() {
  return (
    <div className="h-[22.5px] relative shrink-0 w-full" data-name="Heading 2">
      <p className="absolute font-['Pretendard:SemiBold',sans-serif] leading-[normal] left-0 not-italic text-[#424242] text-[15px] text-nowrap top-[2px]">설정</p>
    </div>
  );
}

function Text4() {
  return (
    <div className="h-[18px] relative shrink-0 w-[52px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Pretendard:Medium',sans-serif] leading-[normal] left-0 not-italic text-[#424242] text-[13px] text-nowrap top-px">LvsEn #1</p>
      </div>
    </div>
  );
}

function Text5() {
  return (
    <div className="bg-[#ebe4f9] h-full relative rounded-[2px] shrink-0" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex h-full items-center justify-center px-[6px] py-0 relative">
        <p className="font-['Pretendard:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#7140d6] text-[10px] text-nowrap">v1.0.0</p>
      </div>
    </div>
  );
}

function Container23() {
  return (
    <div className="content-stretch flex gap-[8px] h-[19px] items-center relative shrink-0 w-full" data-name="Container">
      <Text4 />
      <Text5 />
    </div>
  );
}

function Container24() {
  return (
    <div className="h-[94px] relative shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e0e0e0] border-[0px_0px_0.8px] border-solid inset-0 pointer-events-none" />
      <div className="size-full">
        <div className="content-stretch flex flex-col gap-[8px] items-start pb-[0.8px] pt-[24px] px-[24px] relative size-full">
          <Heading4 />
          <Container23 />
        </div>
      </div>
    </div>
  );
}

function Label11() {
  return (
    <div className="h-[18px] relative shrink-0 w-full" data-name="Label">
      <p className="absolute font-['Pretendard:Medium',sans-serif] leading-[normal] left-0 not-italic text-[#424242] text-[13px] text-nowrap top-[-1.2px]">PortName</p>
    </div>
  );
}

function TextboxDefault() {
  return (
    <div className="absolute h-[36px] left-0 top-0 w-[302px]" data-name="Textbox_Default">
      <div className="absolute bg-[#f5f5f5] border border-[#bdbdbd] border-solid inset-0 rounded-[3px]" />
    </div>
  );
}

function Frame28() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-full">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pl-[8px] pr-[7px] py-[5px] relative size-full">
          <TextboxDefault />
          <p className="font-['Pretendard:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#424242] text-[12px] text-nowrap">COM1</p>
        </div>
      </div>
    </div>
  );
}

function Container25() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] h-[61.6px] items-start relative shrink-0 w-full" data-name="Container">
      <Label11 />
      <Frame28 />
    </div>
  );
}

function Container26() {
  return (
    <div className="content-stretch flex flex-col h-[448px] items-start relative shrink-0 w-full" data-name="Container">
      <Container25 />
    </div>
  );
}

function Container27() {
  return (
    <div className="h-[482px] relative shrink-0 w-full" data-name="Container">
      <div className="overflow-x-clip overflow-y-auto size-full">
        <div className="content-stretch flex flex-col items-start pb-0 pt-[24px] px-[24px] relative size-full">
          <Container26 />
        </div>
      </div>
    </div>
  );
}

function Frame24() {
  return (
    <div className="absolute content-stretch flex flex-col h-[617px] items-start left-[-1px] top-[-1px] w-[350px]">
      <Container24 />
      <Container27 />
    </div>
  );
}

function Frame23() {
  return (
    <div className="absolute bg-white border border-[#e0e0e0] border-solid h-[617px] left-[707px] rounded-[3px] top-[14px] w-[350px]">
      <Frame24 />
    </div>
  );
}

function Group2() {
  return (
    <div className="relative shrink-0 size-[28px]">
      <div className="absolute inset-[-7.14%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
          <g id="Group 1000004054">
            <g filter="url(#filter0_di_4_948)" id="Rectangle 85">
              <path d={svgPaths.p1d34600} fill="var(--fill-0, white)" />
            </g>
            <g id="Group 65">
              <path d={svgPaths.p2d44a930} fill="var(--fill-0, #5D25D0)" id="m" />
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
}

function Heading() {
  return (
    <div className="h-[22px] relative shrink-0 w-[94px]" data-name="Heading 1">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Pretendard:SemiBold',sans-serif] leading-[normal] left-0 not-italic text-[#424242] text-[18px] text-nowrap top-px">Wizard</p>
      </div>
    </div>
  );
}

function Container28() {
  return (
    <div className="content-stretch flex gap-[12px] h-[32px] items-center relative shrink-0 w-full" data-name="Container">
      <Group2 />
      <Heading />
    </div>
  );
}

function Container29() {
  return (
    <div className="h-[80px] relative rounded-[3px] shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e0e0e0] border-[0px_0px_0.8px] border-solid inset-0 pointer-events-none rounded-[3px]" />
      <div className="size-full">
        <div className="content-stretch flex flex-col items-start pb-[0.8px] pt-[24px] px-[24px] relative size-full">
          <Container28 />
        </div>
      </div>
    </div>
  );
}

function Icon2() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g clipPath="url(#clip0_4_2102)" id="Icon">
          <path d="M10 16.6667V18.3333" id="Vector" stroke="var(--stroke-0, #424242)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M10 1.66667V3.33333" id="Vector_2" stroke="var(--stroke-0, #424242)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M14.1667 16.6667V18.3333" id="Vector_3" stroke="var(--stroke-0, #424242)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M14.1667 1.66667V3.33333" id="Vector_4" stroke="var(--stroke-0, #424242)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M1.66667 10H3.33333" id="Vector_5" stroke="var(--stroke-0, #424242)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M1.66667 14.1667H3.33333" id="Vector_6" stroke="var(--stroke-0, #424242)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M1.66667 5.83333H3.33333" id="Vector_7" stroke="var(--stroke-0, #424242)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M16.6667 10H18.3333" id="Vector_8" stroke="var(--stroke-0, #424242)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M16.6667 14.1667H18.3333" id="Vector_9" stroke="var(--stroke-0, #424242)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M16.6667 5.83333H18.3333" id="Vector_10" stroke="var(--stroke-0, #424242)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M5.83333 16.6667V18.3333" id="Vector_11" stroke="var(--stroke-0, #424242)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M5.83333 1.66667V3.33333" id="Vector_12" stroke="var(--stroke-0, #424242)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p2c8a7980} id="Vector_13" stroke="var(--stroke-0, #424242)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p23127840} id="Vector_14" stroke="var(--stroke-0, #424242)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
        <defs>
          <clipPath id="clip0_4_2102">
            <rect fill="white" height="20" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text6() {
  return (
    <div className="h-[18px] relative shrink-0 w-[55px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Pretendard:Medium',sans-serif] leading-[normal] left-0 not-italic text-[#424242] text-[12px] text-nowrap top-[2px]">Controller</p>
      </div>
    </div>
  );
}

function Controller() {
  return (
    <div className="content-stretch flex gap-[12px] h-[44px] items-center pl-[16px] pr-0 py-0 relative rounded-[5px] shrink-0 w-[205px]" data-name="Controller">
      <Icon2 />
      <Text6 />
    </div>
  );
}

function Icon3() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.p18350d00} id="Vector" stroke="var(--stroke-0, #424242)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p380a7500} id="Vector_2" stroke="var(--stroke-0, #424242)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Text7() {
  return (
    <div className="h-[18px] relative shrink-0 w-[43.1px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Pretendard:Medium',sans-serif] leading-[normal] left-[21.5px] not-italic text-[#424242] text-[12px] text-center text-nowrap top-[2px] translate-x-[-50%]">Camera</p>
      </div>
    </div>
  );
}

function Camera() {
  return (
    <div className="content-stretch flex gap-[12px] h-[44px] items-center px-[16px] py-[10px] relative rounded-[5px] shrink-0 w-[205px]" data-name="camera">
      <Icon3 />
      <Text7 />
    </div>
  );
}

function Icon4() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.pdf995c0} id="Vector" stroke="var(--stroke-0, #5D25D0)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M7.5 15H12.5" id="Vector_2" stroke="var(--stroke-0, #5D25D0)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M8.33333 18.3333H11.6667" id="Vector_3" stroke="var(--stroke-0, #5D25D0)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Text8() {
  return (
    <div className="h-[18px] relative shrink-0 w-[55px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Pretendard:Medium',sans-serif] leading-[normal] left-0 not-italic text-[#5d25d0] text-[12px] text-nowrap top-[2px]">Light</p>
      </div>
    </div>
  );
}

function Light() {
  return (
    <div className="bg-[#ebe4f9] content-stretch flex gap-[12px] h-[44px] items-center pl-[16px] pr-0 py-0 relative rounded-[5px] shrink-0 w-[205px]" data-name="Light">
      <Icon4 />
      <Text8 />
    </div>
  );
}

function Icon5() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g clipPath="url(#clip0_4_923)" id="Icon">
          <path d={svgPaths.p14d24500} id="Vector" stroke="var(--stroke-0, #424242)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p25499600} id="Vector_2" stroke="var(--stroke-0, #424242)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
        <defs>
          <clipPath id="clip0_4_923">
            <rect fill="white" height="20" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text9() {
  return (
    <div className="h-[18px] relative shrink-0 w-[55px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Pretendard:Medium',sans-serif] leading-[normal] left-0 not-italic text-[#424242] text-[12px] text-nowrap top-[2px]">FDC</p>
      </div>
    </div>
  );
}

function Fdc() {
  return (
    <div className="content-stretch flex gap-[12px] h-[44px] items-center pl-[16px] pr-0 py-0 relative rounded-[5px] shrink-0 w-[205px]" data-name="FDC">
      <Icon5 />
      <Text9 />
    </div>
  );
}

function Icon6() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.pcddfd00} id="Vector" stroke="var(--stroke-0, #424242)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M17.5 17.5L13.875 13.875" id="Vector_2" stroke="var(--stroke-0, #424242)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M9.16667 6.66667V11.6667" id="Vector_3" stroke="var(--stroke-0, #424242)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M6.66667 9.16667H11.6667" id="Vector_4" stroke="var(--stroke-0, #424242)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Text10() {
  return (
    <div className="h-[18px] relative shrink-0 w-[58px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Pretendard:Medium',sans-serif] leading-[normal] left-0 not-italic text-[#424242] text-[12px] text-nowrap top-[2px]">ZoomLens</p>
      </div>
    </div>
  );
}

function ZoomLens() {
  return (
    <div className="content-stretch flex gap-[12px] h-[44px] items-center pl-[16px] pr-0 py-0 relative rounded-[5px] shrink-0 w-[205px]" data-name="ZoomLens">
      <Icon6 />
      <Text10 />
    </div>
  );
}

function Group() {
  return (
    <div className="absolute inset-[8.33%]" data-name="Group">
      <div className="absolute inset-[-4.5%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.1667 18.1667">
          <g id="Group">
            <path d={svgPaths.p331c9d00} id="Vector" stroke="var(--stroke-0, #424242)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
            <path d={svgPaths.p1dadc080} id="Vector_2" stroke="var(--stroke-0, #424242)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function IconoirLens() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="iconoir:lens">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Group />
      </div>
    </div>
  );
}

function Text11() {
  return (
    <div className="h-[18px] relative shrink-0 w-[58px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Pretendard:Medium',sans-serif] leading-[normal] left-0 not-italic text-[#424242] text-[12px] text-nowrap top-[2px]">Turret</p>
      </div>
    </div>
  );
}

function Turret() {
  return (
    <div className="content-stretch flex gap-[12px] h-[44px] items-center pl-[16px] pr-0 py-0 relative rounded-[5px] shrink-0 w-[205px]" data-name="Turret">
      <IconoirLens />
      <Text11 />
    </div>
  );
}

function Navigation() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] h-[284px] items-start relative shrink-0 w-[205px]" data-name="Navigation">
      <Controller />
      <Camera />
      <Light />
      <Fdc />
      <ZoomLens />
      <Turret />
    </div>
  );
}

function Frame25() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-center relative shrink-0 w-full">
      <Container29 />
      <Navigation />
    </div>
  );
}

function Frame11() {
  return (
    <div className="absolute bg-[#5d25d0] content-stretch flex inset-0 items-center justify-center px-[17px] py-[7px] rounded-[2px]">
      <p className="font-['Pretendard:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12px] text-center text-nowrap text-white">저장</p>
    </div>
  );
}

function ButtonPu() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-full" data-name="Button_pu">
      <Frame11 />
    </div>
  );
}

function Container30() {
  return (
    <div className="h-[64px] relative shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e0e0e0] border-[1px_0px_0px] border-solid inset-0 pointer-events-none" />
      <div className="size-full">
        <div className="content-stretch flex flex-col items-start p-[15px] relative size-full">
          <ButtonPu />
        </div>
      </div>
    </div>
  );
}

function Frame26() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[172px] items-start left-[-1px] top-0 w-[237px]">
      <Frame25 />
      <Container30 />
    </div>
  );
}

function Container31() {
  return (
    <div className="absolute bg-white border border-[#e0e0e0] border-solid h-[617px] left-[14px] rounded-[3px] top-[14px] w-[237px]" data-name="Container">
      <Frame26 />
    </div>
  );
}

export default function HardwareWizardLight() {
  return (
    <div className="bg-[#f5f5f5] relative size-full" data-name="HardwareWizard_Light">
      <Container22 />
      <Frame23 />
      <Container31 />
    </div>
  );
}