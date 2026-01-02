import svgPaths from "./svg-prjhvq5i0q";

function Heading1() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Heading 2">
      <p className="font-['Pretendard:SemiBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#424242] text-[15px] text-nowrap">Controller</p>
    </div>
  );
}

function Paragraph() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Paragraph">
      <p className="font-['Pretendard:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#9e9e9e] text-[13px] text-nowrap">사용할 하드웨어를 선택하고 개수를 지정하세요</p>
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
        <p className="font-['Pretendard:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#424242] text-[13px] text-nowrap">ACS</p>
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
          <p className="font-['Pretendard:Medium',sans-serif] h-[13.067px] leading-[normal] not-italic relative shrink-0 text-[#424242] text-[12px] text-center w-[38px]">3.13.10</p>
          <div className="flex items-center justify-center relative shrink-0 size-[16px]" style={{ "--transform-inner-width": "300", "--transform-inner-height": "150" } as React.CSSProperties}>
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

function Frame3() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-[10px]">
      <div className="flex items-center justify-center relative shrink-0 size-[10px]" style={{ "--transform-inner-width": "300", "--transform-inner-height": "150" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          {[...Array(2).keys()].map((_, i) => (
            <IcBaselineArrowBackIosNew key={i} />
          ))}
        </div>
      </div>
      <div className="flex items-center justify-center relative shrink-0 size-[10px]" style={{ "--transform-inner-width": "300", "--transform-inner-height": "150" } as React.CSSProperties}>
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
        <Frame3 />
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
        <p className="font-['Pretendard:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#424242] text-[13px] text-nowrap">AJIN</p>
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
          <p className="font-['Pretendard:Medium',sans-serif] h-[13.067px] leading-[normal] not-italic relative shrink-0 text-[#424242] text-[12px] w-[38px]">4.1.6.3</p>
          <div className="flex items-center justify-center relative shrink-0 size-[16px]" style={{ "--transform-inner-width": "300", "--transform-inner-height": "150" } as React.CSSProperties}>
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

function Frame4() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-[10px]">
      <div className="flex items-center justify-center relative shrink-0 size-[10px]" style={{ "--transform-inner-width": "300", "--transform-inner-height": "150" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          {[...Array(2).keys()].map((_, i) => (
            <IcBaselineArrowBackIosNew1 key={i} />
          ))}
        </div>
      </div>
      <div className="flex items-center justify-center relative shrink-0 size-[10px]" style={{ "--transform-inner-width": "300", "--transform-inner-height": "150" } as React.CSSProperties}>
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
        <Frame4 />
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

function Container3() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Container">
      <Container1 />
      <Container2 />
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

function HardwareSelector() {
  return (
    <div className="bg-white relative rounded-[5px] shrink-0 w-full" data-name="HardwareSelector">
      <div aria-hidden="true" className="absolute border-[#e0e0e0] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <div className="size-full">
        <div className="content-stretch flex flex-col gap-[16px] items-start p-[24px] relative w-full">
          <Heading2 />
          <Container3 />
          <ButtonPinkIcon />
        </div>
      </div>
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="basis-0 content-stretch flex grow items-center justify-end min-h-px min-w-px relative shrink-0" data-name="Paragraph">
      <p className="font-['Pretendard:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#9e9e9e] text-[12px] text-nowrap">5개 항목</p>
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

function Container4() {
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
        <p className="absolute font-['Pretendard:Medium',sans-serif] leading-[normal] left-0 not-italic text-[#424242] text-[13px] text-nowrap top-px">ID : ACS</p>
      </div>
    </div>
  );
}

function Container5() {
  return (
    <div className="content-stretch flex gap-[8px] h-[19px] items-center relative shrink-0 w-full" data-name="Container">
      <Text />
      <Text1 />
    </div>
  );
}

function Paragraph2() {
  return (
    <div className="h-[15px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Pretendard:Regular',sans-serif] leading-[normal] left-0 not-italic text-[#979797] text-[10px] text-nowrap top-[0.9px]">Version: 3.13.10</p>
    </div>
  );
}

function Container6() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start relative w-full">
        <Container5 />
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

function ButtonIconDelete() {
  return (
    <div className="relative rounded-[4px] shrink-0 size-[32px]" data-name="Button_icon_delete">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-0 pt-[8px] px-[8px] relative size-full">
        <Icon />
      </div>
    </div>
  );
}

function Container7() {
  return (
    <div className="h-[57px] relative shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e0e0e0] border-[0px_0px_0.8px] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pb-[0.8px] pt-0 px-[16px] relative size-full">
          <Container6 />
          <ButtonIconDelete />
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
    <div className="h-[18px] relative shrink-0 w-[52px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Pretendard:Medium',sans-serif] leading-[normal] left-0 not-italic text-[#424242] text-[13px] text-nowrap top-px">ID : AJIN</p>
      </div>
    </div>
  );
}

function Container8() {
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
      <p className="absolute font-['Pretendard:Regular',sans-serif] leading-[normal] left-0 not-italic text-[#979797] text-[10px] text-nowrap top-[1.5px]">Version: 4.1.6.3</p>
    </div>
  );
}

function Container9() {
  return (
    <div className="basis-0 grow h-[38px] min-h-px min-w-px relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start relative size-full">
        <Container8 />
        <Paragraph3 />
      </div>
    </div>
  );
}

function Icon1() {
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

function ButtonIconDelete1() {
  return (
    <div className="relative rounded-[4px] shrink-0 size-[32px]" data-name="Button_icon_delete">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-0 pt-[8px] px-[8px] relative size-full">
        <Icon1 />
      </div>
    </div>
  );
}

function Container10() {
  return (
    <div className="bg-[#f9f6ff] content-stretch flex h-[57px] items-center justify-between pb-px pt-0 px-[16px] relative shrink-0 w-[376px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e0e0e0] border-[0px_0px_1px] border-solid inset-0 pointer-events-none" />
      <Container9 />
      <ButtonIconDelete1 />
    </div>
  );
}

function Text4() {
  return (
    <div className="bg-[#ebe4f9] h-full relative rounded-[2px] shrink-0" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex h-full items-center justify-center px-[6px] py-0 relative">
        <p className="font-['Pretendard:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#7140d6] text-[10px] text-nowrap">#2</p>
      </div>
    </div>
  );
}

function Text5() {
  return (
    <div className="h-[18px] relative shrink-0 w-[48px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Pretendard:Medium',sans-serif] leading-[normal] left-0 not-italic text-[#424242] text-[13px] text-nowrap top-px">ID : ACS</p>
      </div>
    </div>
  );
}

function Container11() {
  return (
    <div className="content-stretch flex gap-[8px] h-[19px] items-center relative shrink-0 w-full" data-name="Container">
      <Text4 />
      <Text5 />
    </div>
  );
}

function Paragraph4() {
  return (
    <div className="h-[15px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Pretendard:Regular',sans-serif] leading-[normal] left-0 not-italic text-[#979797] text-[10px] text-nowrap top-[0.9px]">Version: 3.13.10</p>
    </div>
  );
}

function Container12() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start relative w-full">
        <Container11 />
        <Paragraph4 />
      </div>
    </div>
  );
}

function Icon2() {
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

function ButtonIconDelete2() {
  return (
    <div className="relative rounded-[4px] shrink-0 size-[32px]" data-name="Button_icon_delete">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-0 pt-[8px] px-[8px] relative size-full">
        <Icon2 />
      </div>
    </div>
  );
}

function Container13() {
  return (
    <div className="h-[57px] relative shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e0e0e0] border-[0px_0px_0.8px] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pb-[0.8px] pt-0 px-[16px] relative size-full">
          <Container12 />
          <ButtonIconDelete2 />
        </div>
      </div>
    </div>
  );
}

function Text6() {
  return (
    <div className="bg-[#ebe4f9] h-full relative rounded-[2px] shrink-0" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex h-full items-center justify-center px-[6px] py-0 relative">
        <p className="font-['Pretendard:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#7140d6] text-[10px] text-nowrap">#3</p>
      </div>
    </div>
  );
}

function Text7() {
  return (
    <div className="h-[18px] relative shrink-0 w-[48px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Pretendard:Medium',sans-serif] leading-[normal] left-0 not-italic text-[#424242] text-[13px] text-nowrap top-px">ID : ACS</p>
      </div>
    </div>
  );
}

function Container14() {
  return (
    <div className="content-stretch flex gap-[8px] h-[19px] items-center relative shrink-0 w-full" data-name="Container">
      <Text6 />
      <Text7 />
    </div>
  );
}

function Paragraph5() {
  return (
    <div className="h-[15px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Pretendard:Regular',sans-serif] leading-[normal] left-0 not-italic text-[#979797] text-[10px] text-nowrap top-[-2px]">Version: 3.13.10</p>
    </div>
  );
}

function Container15() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start relative w-full">
        <Container14 />
        <Paragraph5 />
      </div>
    </div>
  );
}

function Icon3() {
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

function ButtonIconDelete3() {
  return (
    <div className="relative rounded-[4px] shrink-0 size-[32px]" data-name="Button_icon_delete">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-0 pt-[8px] px-[8px] relative size-full">
        <Icon3 />
      </div>
    </div>
  );
}

function Container16() {
  return (
    <div className="h-[57px] relative shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e0e0e0] border-[0px_0px_0.8px] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pb-[0.8px] pt-0 px-[16px] relative size-full">
          <Container15 />
          <ButtonIconDelete3 />
        </div>
      </div>
    </div>
  );
}

function Container17() {
  return (
    <div className="absolute content-stretch flex flex-col h-[199px] items-start left-px overflow-x-clip overflow-y-auto top-[51px] w-[377px]" data-name="Container">
      <Container7 />
      <Container10 />
      <Container13 />
      {[...Array(3).keys()].map((_, i) => (
        <Container16 key={i} />
      ))}
    </div>
  );
}

function HardwareList() {
  return (
    <div className="bg-white h-[250px] relative rounded-[5px] shrink-0 w-full" data-name="HardwareList">
      <div aria-hidden="true" className="absolute border-[#e0e0e0] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <Container4 />
      <Container17 />
    </div>
  );
}

function Container18() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] h-[475px] items-start relative shrink-0 w-full" data-name="Container">
      <HardwareSelector />
      <HardwareList />
    </div>
  );
}

function Container19() {
  return (
    <div className="absolute content-stretch flex flex-col h-[523px] items-start left-1/2 overflow-clip pb-0 pt-[24px] px-[24px] top-[93px] translate-x-[-50%] w-[426px]" data-name="Container">
      <Container18 />
    </div>
  );
}

function Container20() {
  return (
    <div className="absolute bg-white border border-[#e0e0e0] border-solid h-[617px] left-[265px] rounded-[3px] top-[14px] w-[428px]" data-name="Container">
      <Container />
      <Container19 />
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

function Text8() {
  return (
    <div className="h-[18px] relative shrink-0 w-[47px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Pretendard:Medium',sans-serif] leading-[normal] left-0 not-italic text-[#424242] text-[13px] text-nowrap top-px">AJIN #1</p>
      </div>
    </div>
  );
}

function Text9() {
  return (
    <div className="bg-[#ebe4f9] h-full relative rounded-[2px] shrink-0" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex h-full items-center justify-center px-[6px] py-0 relative">
        <p className="font-['Pretendard:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#7140d6] text-[10px] text-nowrap">v4.1.6.3</p>
      </div>
    </div>
  );
}

function Container21() {
  return (
    <div className="content-stretch flex gap-[8px] h-[19px] items-center relative shrink-0 w-full" data-name="Container">
      <Text8 />
      <Text9 />
    </div>
  );
}

function Container22() {
  return (
    <div className="h-[94px] relative shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e0e0e0] border-[0px_0px_0.8px] border-solid inset-0 pointer-events-none" />
      <div className="size-full">
        <div className="content-stretch flex flex-col gap-[8px] items-start pb-[0.8px] pt-[24px] px-[24px] relative size-full">
          <Heading4 />
          <Container21 />
        </div>
      </div>
    </div>
  );
}

function Label2() {
  return (
    <div className="h-[18px] relative shrink-0 w-full" data-name="Label">
      <p className="absolute font-['Pretendard:Medium',sans-serif] leading-[normal] left-0 not-italic text-[#424242] text-[13px] text-nowrap top-[-1.2px]">IP</p>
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

function Frame9() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-full">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pl-[8px] pr-[7px] py-[5px] relative size-full">
          <TextboxDefault />
          <p className="font-['Pretendard:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#424242] text-[12px] text-nowrap">127.0.0.1</p>
        </div>
      </div>
    </div>
  );
}

function Container23() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] h-[61.6px] items-start relative shrink-0 w-full" data-name="Container">
      <Label2 />
      <Frame9 />
    </div>
  );
}

function Label3() {
  return (
    <div className="h-[18px] relative shrink-0 w-full" data-name="Label">
      <p className="absolute font-['Pretendard:Medium',sans-serif] leading-[normal] left-0 not-italic text-[#424242] text-[13px] text-nowrap top-[-1.2px]">Port</p>
    </div>
  );
}

function TextboxDefault1() {
  return (
    <div className="absolute h-[36px] left-0 top-[-0.2px] w-[302px]" data-name="Textbox_Default">
      <div className="absolute bg-[#f5f5f5] border border-[#bdbdbd] border-solid inset-0 rounded-[3px]" />
    </div>
  );
}

function Frame10() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-full">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pl-[8px] pr-[7px] py-[5px] relative size-full">
          <TextboxDefault1 />
          <p className="font-['Pretendard:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#424242] text-[12px] text-nowrap">701</p>
        </div>
      </div>
    </div>
  );
}

function Container24() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] h-[61.6px] items-start relative shrink-0 w-full" data-name="Container">
      <Label3 />
      <Frame10 />
    </div>
  );
}

function Label4() {
  return (
    <div className="h-[18px] relative shrink-0 w-full" data-name="Label">
      <p className="absolute font-['Pretendard:Medium',sans-serif] leading-[normal] left-0 not-italic text-[#424242] text-[13px] text-nowrap top-[-1.2px]">AxisCount</p>
    </div>
  );
}

function TextboxDefault2() {
  return (
    <div className="absolute h-[36px] left-0 top-[-0.2px] w-[302px]" data-name="Textbox_Default">
      <div className="absolute bg-[#f5f5f5] border border-[#bdbdbd] border-solid inset-0 rounded-[3px]" />
    </div>
  );
}

function Frame11() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-full">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pl-[8px] pr-[7px] py-[5px] relative size-full">
          <TextboxDefault2 />
          <p className="font-['Pretendard:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#424242] text-[12px] text-nowrap">5</p>
        </div>
      </div>
    </div>
  );
}

function Container25() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] h-[61.6px] items-start relative shrink-0 w-full" data-name="Container">
      <Label4 />
      <Frame11 />
    </div>
  );
}

function Label5() {
  return (
    <div className="h-[18px] relative shrink-0 w-full" data-name="Label">
      <p className="absolute font-['Pretendard:Medium',sans-serif] leading-[normal] left-0 not-italic text-[#424242] text-[13px] text-nowrap top-[-1.2px]">InputCount</p>
    </div>
  );
}

function TextboxDefault3() {
  return (
    <div className="absolute h-[36px] left-0 top-0 w-[302px]" data-name="Textbox_Default">
      <div className="absolute bg-[#f5f5f5] border border-[#bdbdbd] border-solid inset-0 rounded-[3px]" />
    </div>
  );
}

function Frame12() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-full">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pl-[8px] pr-[7px] py-[5px] relative size-full">
          <TextboxDefault3 />
          <p className="font-['Pretendard:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#424242] text-[12px] text-nowrap">32</p>
        </div>
      </div>
    </div>
  );
}

function Container26() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] h-[61.6px] items-start relative shrink-0 w-full" data-name="Container">
      <Label5 />
      <Frame12 />
    </div>
  );
}

function Label6() {
  return (
    <div className="h-[18px] relative shrink-0 w-full" data-name="Label">
      <p className="absolute font-['Pretendard:Medium',sans-serif] leading-[normal] left-0 not-italic text-[#424242] text-[13px] text-nowrap top-[-1.2px]">OutputCount</p>
    </div>
  );
}

function TextboxDefault4() {
  return (
    <div className="absolute h-[36px] left-0 top-[-0.4px] w-[302px]" data-name="Textbox_Default">
      <div className="absolute bg-[#f5f5f5] border border-[#bdbdbd] border-solid inset-0 rounded-[3px]" />
    </div>
  );
}

function Frame13() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-full">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pl-[8px] pr-[7px] py-[5px] relative size-full">
          <TextboxDefault4 />
          <p className="font-['Pretendard:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#424242] text-[12px] text-nowrap">32</p>
        </div>
      </div>
    </div>
  );
}

function Container27() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] h-[61.6px] items-start relative shrink-0 w-full" data-name="Container">
      <Label6 />
      <Frame13 />
    </div>
  );
}

function Label7() {
  return (
    <div className="h-[18px] relative shrink-0 w-full" data-name="Label">
      <p className="absolute font-['Pretendard:Medium',sans-serif] leading-[normal] left-0 not-italic text-[#424242] text-[13px] text-nowrap top-[-1.2px]">Module Search</p>
    </div>
  );
}

function ButtonNavy() {
  return (
    <div className="bg-[#1a1b34] h-[34px] relative rounded-[2px] shrink-0 w-full" data-name="Button_Navy">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[18px] py-[7px] relative size-full">
          <p className="font-['Pretendard:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12px] text-center text-nowrap text-white">Auto Search</p>
        </div>
      </div>
    </div>
  );
}

function Container28() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] h-[60px] items-start relative shrink-0 w-full" data-name="Container">
      <Label7 />
      <ButtonNavy />
    </div>
  );
}

function Container29() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] h-[448px] items-start relative shrink-0 w-full" data-name="Container">
      <Container23 />
      <Container24 />
      <Container25 />
      <Container26 />
      <Container27 />
      <Container28 />
    </div>
  );
}

function Container30() {
  return (
    <div className="h-[482px] relative shrink-0 w-full" data-name="Container">
      <div className="overflow-x-clip overflow-y-auto size-full">
        <div className="content-stretch flex flex-col items-start pb-0 pt-[24px] px-[24px] relative size-full">
          <Container29 />
        </div>
      </div>
    </div>
  );
}

function Frame6() {
  return (
    <div className="absolute content-stretch flex flex-col h-[617px] items-start left-[-1px] top-[-1px] w-[350px]">
      <Container22 />
      <Container30 />
    </div>
  );
}

function Frame5() {
  return (
    <div className="absolute bg-white border border-[#e0e0e0] border-solid h-[617px] left-[707px] rounded-[3px] top-[14px] w-[350px]">
      <Frame6 />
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

function Container31() {
  return (
    <div className="content-stretch flex gap-[12px] h-[32px] items-center relative shrink-0 w-full" data-name="Container">
      <Group2 />
      <Heading />
    </div>
  );
}

function Container32() {
  return (
    <div className="h-[80px] relative rounded-[3px] shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e0e0e0] border-[0px_0px_0.8px] border-solid inset-0 pointer-events-none rounded-[3px]" />
      <div className="size-full">
        <div className="content-stretch flex flex-col items-start pb-[0.8px] pt-[24px] px-[24px] relative size-full">
          <Container31 />
        </div>
      </div>
    </div>
  );
}

function Icon4() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g clipPath="url(#clip0_4_932)" id="Icon">
          <path d="M10 16.6667V18.3333" id="Vector" stroke="var(--stroke-0, #5D25D0)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M10 1.66667V3.33333" id="Vector_2" stroke="var(--stroke-0, #5D25D0)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M14.1667 16.6667V18.3333" id="Vector_3" stroke="var(--stroke-0, #5D25D0)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M14.1667 1.66667V3.33333" id="Vector_4" stroke="var(--stroke-0, #5D25D0)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M1.66667 10H3.33333" id="Vector_5" stroke="var(--stroke-0, #5D25D0)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M1.66667 14.1667H3.33333" id="Vector_6" stroke="var(--stroke-0, #5D25D0)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M1.66667 5.83333H3.33333" id="Vector_7" stroke="var(--stroke-0, #5D25D0)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M16.6667 10H18.3333" id="Vector_8" stroke="var(--stroke-0, #5D25D0)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M16.6667 14.1667H18.3333" id="Vector_9" stroke="var(--stroke-0, #5D25D0)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M16.6667 5.83333H18.3333" id="Vector_10" stroke="var(--stroke-0, #5D25D0)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M5.83333 16.6667V18.3333" id="Vector_11" stroke="var(--stroke-0, #5D25D0)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M5.83333 1.66667V3.33333" id="Vector_12" stroke="var(--stroke-0, #5D25D0)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p2c8a7980} id="Vector_13" stroke="var(--stroke-0, #5D25D0)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p23127840} id="Vector_14" stroke="var(--stroke-0, #5D25D0)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
        <defs>
          <clipPath id="clip0_4_932">
            <rect fill="white" height="20" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text10() {
  return (
    <div className="h-[18px] relative shrink-0 w-[55px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Pretendard:Medium',sans-serif] leading-[normal] left-0 not-italic text-[#5d25d0] text-[12px] text-nowrap top-[2px]">Controller</p>
      </div>
    </div>
  );
}

function Controller() {
  return (
    <div className="bg-[#ebe4f9] content-stretch flex gap-[12px] h-[44px] items-center pl-[16px] pr-0 py-0 relative rounded-[5px] shrink-0 w-[205px]" data-name="Controller">
      <Icon4 />
      <Text10 />
    </div>
  );
}

function Icon5() {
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

function Text11() {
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
      <Icon5 />
      <Text11 />
    </div>
  );
}

function Icon6() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.pdf995c0} id="Vector" stroke="var(--stroke-0, #424242)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M7.5 15H12.5" id="Vector_2" stroke="var(--stroke-0, #424242)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M8.33333 18.3333H11.6667" id="Vector_3" stroke="var(--stroke-0, #424242)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Text12() {
  return (
    <div className="h-[18px] relative shrink-0 w-[55px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Pretendard:Medium',sans-serif] leading-[normal] left-0 not-italic text-[#424242] text-[12px] text-nowrap top-[2px]">Light</p>
      </div>
    </div>
  );
}

function Light() {
  return (
    <div className="content-stretch flex gap-[12px] h-[44px] items-center pl-[16px] pr-0 py-0 relative rounded-[5px] shrink-0 w-[205px]" data-name="Light">
      <Icon6 />
      <Text12 />
    </div>
  );
}

function Icon7() {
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

function Text13() {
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
      <Icon7 />
      <Text13 />
    </div>
  );
}

function Icon8() {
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

function Text14() {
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
      <Icon8 />
      <Text14 />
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

function Text15() {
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
      <Text15 />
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

function Frame7() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-center relative shrink-0 w-full">
      <Container32 />
      <Navigation />
    </div>
  );
}

function Frame2() {
  return (
    <div className="absolute bg-[#5d25d0] content-stretch flex inset-0 items-center justify-center px-[17px] py-[7px] rounded-[2px]">
      <p className="font-['Pretendard:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12px] text-center text-nowrap text-white">저장</p>
    </div>
  );
}

function ButtonPu() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-full" data-name="Button_pu">
      <Frame2 />
    </div>
  );
}

function Container33() {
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

function Frame8() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[172px] items-start left-[-1px] top-0 w-[237px]">
      <Frame7 />
      <Container33 />
    </div>
  );
}

function Container34() {
  return (
    <div className="absolute bg-white border border-[#e0e0e0] border-solid h-[617px] left-[14px] rounded-[3px] top-[14px] w-[237px]" data-name="Container">
      <Frame8 />
    </div>
  );
}

export default function HardwareWizardController() {
  return (
    <div className="bg-[#f5f5f5] relative size-full" data-name="HardwareWizard_Controller_설정">
      <Container20 />
      <Frame5 />
      <Container34 />
    </div>
  );
}