# 오늘의 환율 (Currency Alert App)

실시간 환율 정보를 확인하고 사용자 지정 알림을 받을 수 있는 멀티 플랫폼 환율 앱입니다.

## ✨ 주요 기능

-   **실시간 환율 조회**: 전 세계 주요 통화의 현재 환율을 KRW(원화) 기준으로 확인.
-   **다중 알림 설정**: 관심 통화별로 목표 환율(최저/최고)을 설정하여 실시간 알림 수신.
-   **계산기 모드**: 선택한 통화와 원화 간의 양방향 환율 계산기 제공.
-   **다크 모드 지원**: 사용자 선호에 따른 라이트/다크 테마 전환 및 설정 유지.
-   **다국어 지원**: 한국어, 영어, 일본어, 중국어, 독일어, 스페인어 지원.
-   **백그라운드 동기화**: 앱이 닫혀있어도 정기적으로 환율을 체크하여 알림 발송.

## 🛠 기술 스택

-   **Framework**: Expo (React Native)
-   **Language**: TypeScript
-   **UI Library**: React Native Paper (Material Design 3)
-   **State/Storage**: AsyncStorage (영구 저장)
-   **Navigation**: React Navigation (Bottom Tabs & Stack)
-   **I18n**: i18next & react-i18next
-   **Background Task**: Expo Background Fetch & Task Manager

## 🚀 시작하기

### 1. 사전 요구사항
-   Node.js (LTS 버전 권장)
-   pnpm (`npm install -g pnpm`)
-   [Expo Go](https://expo.dev/go) 앱 (모바일 기기)

### 2. 설치
```bash
# 저장소 복제 (생략 가능)
cd currency-alert-app

# 의존성 설치
pnpm install
```

### 3. 로컬 실행
```bash
# 앱 실행
pnpm start
```
터미널에 나타나는 QR 코드를 **Expo Go** 앱으로 스캔하여 실시간으로 확인하세요.

---

## 📦 배포 (Deployment)

본 프로젝트는 **EAS (Expo Application Services)**를 사용하여 빌드 및 배포됩니다.

### 1. EAS CLI 설치 및 로그인
```bash
npm install -g eas-cli
eas login
```

### 2. Expo Go 프리뷰 (EAS Update)
유료 계정 없이 Expo Go 앱을 통해 다른 사람에게 앱을 공유하거나 업로드하여 확인하고 싶을 때 사용합니다.
```bash
eas update --branch preview --message "Update message"
```

### 3. 실제 앱 빌드 (Standalone Build)
실제 기기에 설치 가능한 파일(APK/IPA)을 생성합니다.

#### 안드로이드 (APK)
```bash
eas build -p android --profile preview
```

#### iOS (IPA)
*Apple Developer Program($99/year) 가입이 필요합니다.*
```bash
eas build -p ios --profile preview
```

### 4. 스토어 배포 (Production)
```bash
eas build --platform all --profile production
```
빌드 완료 후 `eas submit` 명령어를 사용하여 Google Play Store 또는 Apple App Store에 제출할 수 있습니다.

## 📁 프로젝트 구조
-   `src/api/`: 외부 환율 API 연동 로직
-   `src/context/`: 테마 및 글로벌 상태 관리
-   `src/i18n/`: 다국어 JSON 번역 데이터
-   `src/screens/`: 각 기능별 화면 컴포넌트
-   `src/storage/`: AsyncStorage 데이터 저장 로직
-   `src/tasks/`: 백그라운드 작업 정의
-   `src/utils/`: 환율 계산 및 알림 로직 등 유틸리티
