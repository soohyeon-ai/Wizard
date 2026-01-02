# 🚀 빠른 시작 가이드

## ⚡ 3단계로 실행하기

### 1️⃣ Visual Studio로 솔루션 열기

```
파일 위치:
C:\Users\soohyeon\Downloads\Wizard Hardware Setup\HardwareWizard.sln

→ 더블클릭
```

### 2️⃣ 빌드

```
Visual Studio 메뉴:
Build > Rebuild Solution

단축키: Ctrl + Shift + B
```

### 3️⃣ 실행

```
F5 키 누르기
```

---

## ✅ 수정 완료 사항

모든 오류가 수정되었습니다:

- ✅ App.xaml 전역 리소스 설정
- ✅ 프로젝트 GUID 통일
- ✅ Converter 통합 및 등록
- ✅ Background 색상 수정

---

## 🐛 문제 발생 시

### "리소스를 찾을 수 없습니다" 오류

```
1. HardwareWizard 프로젝트 우클릭
2. Add > Reference...
3. Projects > UserControlsLib1 체크
4. OK
5. Rebuild Solution
```

### 여전히 안 되면

```
1. Visual Studio 종료
2. bin, obj 폴더 삭제
3. Visual Studio 재시작
4. Rebuild Solution
```

---

## 📚 상세 문서

- **빌드_및_실행_가이드.md** - 상세 빌드 방법
- **리소스_참조_문제_해결_가이드.md** - 문제 해결
- **최종_빌드_가이드.txt** - 한눈에 보기

---

## 🎯 실행 후 테스트

1. Sidebar에서 Controller 클릭
2. ACS 체크박스 선택
3. 수량 입력 (▲▼)
4. [확인] 버튼 클릭
5. 추가된 항목 클릭
6. 우측 설정 패널에서 IP 입력
7. [저장] 버튼 클릭

---

**성공하시길 바랍니다! 🎉**

