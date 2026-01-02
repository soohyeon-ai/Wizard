# Hardware Wizard Setup - WPF Application

## 📋 프로젝트 개요

Figma Make로 생성된 React UI를 WPF XAML로 변환한 하드웨어 설정 마법사 애플리케이션입니다.

## 🏗️ 솔루션 구조

```
HardwareWizard.sln
├── HardwareWizard (메인 프로젝트)
│   ├── Views/
│   │   └── HardwareWizardMainView.xaml     # 메인 UI
│   ├── ViewModels/
│   │   ├── HardwareWizardViewModel.cs      # 메인 ViewModel
│   │   ├── HardwareOptionViewModel.cs      # 옵션 ViewModel
│   │   └── HardwareViewModel.cs            # 하드웨어 항목 ViewModel
│   ├── Models/
│   │   └── HardwareType.cs                 # 데이터 모델
│   ├── Converters/
│   │   ├── CountToVisibilityConverter.cs   # Count → Visibility
│   │   ├── NullToVisibilityConverter.cs    # Null → Visibility
│   │   └── BoolToVisibilityConverter.cs    # Bool → Visibility
│   ├── MainWindow.xaml                     # 메인 윈도우
│   └── App.xaml                            # 애플리케이션
│
└── UserControlsLib1 (기존 UI 라이브러리)
    └── Styles/
        ├── Project_Color.xaml              # 색상 리소스
        ├── Project_Font.xaml               # 폰트 리소스
        └── default/
            ├── Checkbox_default.xaml       # 체크박스 스타일
            ├── Textbox_default.xaml        # 텍스트박스 스타일
            ├── Combobox_default.xaml       # 콤보박스 스타일
            └── button_default.xaml         # 버튼 스타일
```

## 🚀 실행 방법

### 1. Visual Studio에서 열기

```bash
# HardwareWizard.sln 파일을 더블클릭하거나
# Visual Studio에서 File > Open > Project/Solution 선택
```

### 2. 빌드 및 실행

```
F5 키 또는 Debug > Start Debugging
```

### 3. 요구사항

- **Visual Studio 2019 이상**
- **.NET Framework 4.8**
- **Windows 10/11**

## 📐 UI 구조

### 3열 레이아웃

```
┌────────────────────────────────────────────┐
│  ┌─────┐  ┌──────────────┐  ┌─────────┐  │
│  │     │  │              │  │         │  │
│  │Side │  │   Hardware   │  │ Config  │  │
│  │ bar │  │   Section    │  │ Panel   │  │
│  │     │  │              │  │         │  │
│  │237px│  │   Flex 1*    │  │  330px  │  │
│  └─────┘  └──────────────┘  └─────────┘  │
└────────────────────────────────────────────┘
```

### 주요 기능

1. **Sidebar (좌측)**
   - 하드웨어 타입 선택 (Controller, Camera, Light, FDC, ZoomLens, Turret)
   - 저장 버튼

2. **Hardware Section (중앙)**
   - 하드웨어 선택 (체크박스 + 버전 선택 + 수량 입력)
   - 추가된 하드웨어 목록
   - 선택/삭제 기능

3. **Config Panel (우측)**
   - 선택된 하드웨어 설정
   - 하드웨어 타입별 동적 폼

## 🎨 UserControlsLib1 재활용

### 재활용 컴포넌트

| 컴포넌트 | 재활용 리소스 | 사용처 |
|---------|-------------|--------|
| 체크박스 | `Checkbox_default` | 하드웨어 선택 |
| 텍스트박스 | `RoundedTextBoxStyle` | 설정 입력 |
| 콤보박스 | `ComboBoxToggleButton_default` | 버전 선택 |
| 버튼 | `Button_Pu` | 저장/확인 버튼 |
| 색상 | `Project_Color.xaml` | 전체 색상 |
| 폰트 | `Project_Font.xaml` | 전체 폰트 |

**재활용률: 85%**

## 🔧 MVVM 패턴

### ViewModel 구조

```csharp
HardwareWizardViewModel (메인)
├── SelectedHardwareType          # 선택된 하드웨어 타입
├── HardwareOptions               # 하드웨어 옵션 목록
├── HardwareList                  # 추가된 하드웨어 목록
├── SelectedHardware              # 선택된 하드웨어
└── Commands
    ├── ChangeTabCommand          # 탭 변경
    ├── AddHardwareCommand        # 하드웨어 추가
    ├── SelectHardwareCommand     # 하드웨어 선택
    ├── DeleteHardwareCommand     # 하드웨어 삭제
    ├── SaveCommand               # 저장
    └── AutoSearchCommand         # 자동 검색
```

### 데이터 바인딩

```xml
<!-- ViewModel 연결 -->
<views:HardwareWizardMainView DataContext="{Binding HardwareWizardViewModel}"/>

<!-- 속성 바인딩 -->
<TextBlock Text="{Binding SelectedHardwareType}"/>

<!-- 컬렉션 바인딩 -->
<ItemsControl ItemsSource="{Binding HardwareList}"/>

<!-- Command 바인딩 -->
<Button Command="{Binding SaveCommand}"/>
```

## 📝 커스터마이징

### 색상 변경

`UserControlsLib1/Styles/Project_Color.xaml` 파일에서 색상 수정:

```xml
<SolidColorBrush x:Key="Machine500" Color="#5D25D0" />
<SolidColorBrush x:Key="Gray800" Color="#424242" />
```

### 폰트 변경

`UserControlsLib1/Styles/Project_Font.xaml` 파일에서 폰트 수정:

```xml
<Style x:Key="Titleh5" TargetType="TextBlock">
    <Setter Property="FontSize" Value="15" />
</Style>
```

### 하드웨어 옵션 추가

`HardwareWizard/Models/HardwareType.cs` 파일의 `HardwareOptionsData.GetOptions()` 메서드 수정:

```csharp
case HardwareType.Controller:
    return new[]
    {
        new HardwareOptionData { 
            Name = "NewController", 
            Versions = new[] { "1.0.0", "0.9.0" } 
        }
    };
```

## 🐛 문제 해결

### 빌드 오류

1. **UserControlsLib1 참조 오류**
   - 솔루션 탐색기에서 참조 확인
   - UserControlsLib1 프로젝트가 같은 솔루션에 있는지 확인

2. **리소스 찾을 수 없음**
   - `Project_Color.xaml`, `Project_Font.xaml` 파일 존재 확인
   - Build Action이 "Resource"로 설정되어 있는지 확인

3. **Converter 오류**
   - Converter 클래스가 올바르게 생성되었는지 확인
   - XAML에서 namespace 선언 확인:
     ```xml
     xmlns:converters="clr-namespace:HardwareWizard.Converters"
     ```

### 실행 오류

1. **ViewModel 바인딩 오류**
   - Output 창에서 Binding 오류 확인
   - DataContext가 올바르게 설정되었는지 확인

2. **Command 실행 안됨**
   - ICommand 구현 확인
   - CanExecute 메서드 확인

## 📚 참고 문서

- **WPF_Conversion_Guide.md** - 상세 변환 가이드
- **WPF_변환_요약.md** - 빠른 참조 요약
- **NumberInput_UserControl_Proposal.xaml** - NumberInput 컨트롤 제안

## 🔄 업데이트 이력

### v1.0 (2026-01-02)
- ✅ Figma Make UI → WPF XAML 변환 완료
- ✅ MVVM 패턴 적용
- ✅ UserControlsLib1 재활용 (85%)
- ✅ Visual Studio 솔루션 생성
- ✅ 전체 기능 구현 완료

## 📞 문의

프로젝트 관련 문의사항은 이슈로 등록해주세요.

---

**Hardware Wizard Setup v1.0**  
WPF Application | MVVM Pattern | .NET Framework 4.8

