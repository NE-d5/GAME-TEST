# 웹 게임 스타터 킷

Phaser + React + TypeScript + Vite + Tailwind CSS 기반의 2D 웹 게임 시작 프로젝트입니다.
예제 게임 "별 모으기"가 들어 있습니다.

## 실행

Node.js가 필요합니다.

```bash
npm install
npm run dev      # 개발 서버
npm run build    # 타입 검사 후 dist/ 생성
npm run preview  # 빌드 결과 확인
```

## 구조

| 파일 | 역할 |
|---|---|
| `src/App.tsx` | 메뉴, 게임 오버 화면, 최고 점수 저장 |
| `src/GameCanvas.tsx` | React와 Phaser 연결 |
| `src/game/createGame.ts` | 화면 크기, 물리 등 게임 설정 |
| `src/game/MainScene.ts` | 게임 규칙 (이동, 충돌, 점수) |

이미지와 사운드는 `public/` 폴더를 만들어 넣고, 씬의 `preload()`에서 불러옵니다.

## 기술 스택

| 기술 | 선택 이유 |
|---|---|
| Phaser | 물리, 충돌, 스프라이트, 사운드, 입력 내장 |
| TypeScript | 게임 상태 버그 조기 발견 |
| Vite | 빠른 실행, 적은 설정 |
| React + Tailwind CSS | 메뉴, 랭킹, 설정 화면 구성 |

## 목적별 확장

이 킷에는 아래 기술이 설치되어 있지 않습니다. 필요할 때 추가합니다.

| 목적 | 추천 스택 |
|---|---|
| 빠르게 만들기 | 현재 구성 그대로 사용 |
| 포트폴리오 | Next.js + Phaser + Tailwind + Supabase(로그인, 랭킹), Vercel 배포 |
| API 서버 (랭킹, 저장) | Next.js Route Handlers + Supabase |
| 실시간 멀티플레이 | Phaser + Colyseus (Node.js 게임 서버) |
| 3D 게임 | React Three Fiber + drei + Rapier |
| 퍼즐, 카드, 보드 게임 | React + Tailwind만 사용 (게임 엔진 불필요) |

백엔드, 상태관리 라이브러리, 멀티플레이는 게임 루프가 재미있어진 뒤에 추가하는 것을 권장합니다.

## 배포

`npm run build` 후 `dist/` 폴더를 Vercel, Netlify, GitHub Pages에 올립니다.
itch.io는 `dist/` 안의 파일들을 zip으로 압축해 업로드합니다.

## 주의

최고 점수는 브라우저(localStorage)에만 저장됩니다.
점수는 사용자가 조작할 수 있으므로, 공개 랭킹을 만들 때는 서버에서 검증해야 합니다.
