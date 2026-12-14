# 🎞️ REWIND

> 시대별 명작 영화를 탐색하고, 시청 가능한 OTT 정보를 확인할 수 있는 레트로 영화 아카이브 웹 서비스

| 항목 | 내용 |
|---|---|
| 기간 | 2026.06 |
| 인원 | 개인 프로젝트 |
| 역할 | 프론트엔드 개발 (기획, 디자인, 구현) |
| 사용 기술 | React, TypeScript, Vite, Tailwind CSS, React Router, TMDB API |
| 포트폴리오 | [상세 페이지](https://lcr-s-portfolio.vercel.app/projects/rewind) |

## 🎬 시연 영상

- [시연 영상 1](https://youtu.be/ORr9f2Nok90)
- [시연 영상 2](https://youtu.be/LdeaN4KBwPA)

---

## 📌 프로젝트 소개

REWIND는 1970년대부터 2020년대까지 시대별 인기 영화를 한눈에 둘러볼 수 있는 영화 큐레이션 서비스입니다.

사용자는 원하는 시대를 선택해 TOP 10 영화를 확인하고, 영화 상세 정보와 시청 가능한 OTT 정보를 볼 수 있습니다. 관심 있는 영화는 `MY LIST`에 저장할 수 있습니다.

### 만든 이유
내가 구독 중인 OTT에서 볼 수 있는 시대별 명작 영화를 한곳에서 찾을 수 있도록, 시대를 고르면 명작과 시청 가능한 OTT를 함께 보여 주는 서비스를 만들었습니다.

---

## ✨ 주요 기능

- 1970s ~ 2020s 시대별 영화 탐색
- 시대별 TOP 10 영화 제공
- 영화 상세 정보 (포스터, 개봉연도, 평점, 줄거리, 장르)
- 시청 가능한 OTT 정보 확인과 OTT 필터
- MY LIST 저장 및 삭제 (localStorage로 유지)
- Skeleton UI 로딩 상태
- 반응형 UI

## 📄 페이지 구성

| 페이지 | 설명 |
|---|---|
| Home | 시대 선택 및 시대별 TOP 10 미리보기 |
| EraPage | 선택한 시대의 영화 목록과 OTT 필터 |
| MovieDetail | 영화 상세 정보 및 시청 가능 OTT |
| MY LIST | 저장한 영화 목록 |

---

## 🛠 기술 스택

| 구분 | 기술 |
|---|---|
| Frontend | React 19, TypeScript |
| Build Tool | Vite |
| Styling | Tailwind CSS 4 |
| Routing | React Router DOM 7 |
| API | TMDB API (영화 정보, Watch Providers) |
| State | useState, useEffect, useContext |
| Storage | localStorage |
| Lint | ESLint |

---

## 🧠 주요 구현 포인트

- **실제 영화 데이터 조회:** TMDB API로 영화 제목, 포스터, 개봉연도, 평점, 줄거리, 장르를 가져옵니다.
- **시대별 요청:** 시대마다 연도 범위를 정해 두고, 그 범위로 영화 데이터를 요청합니다.
- **OTT 정보:** Watch Providers API로 영화별 시청 가능한 OTT를 표시하고, 목록에서 OTT로 걸러 볼 수 있습니다.
- **MY LIST:** `useContext`로 여러 페이지에서 같은 목록을 공유하고, `localStorage`에 저장해 새로고침 후에도 유지합니다.
- **로딩 상태:** 데이터를 불러오는 동안 Skeleton UI를 보여 줍니다.

## 🎨 디자인 컨셉

일반적인 OTT 서비스 UI가 아닌, **레트로 영화 아카이브**를 컨셉으로 제작했습니다.

- 빈티지 영화 포스터와 독립 영화관 브로슈어 느낌
- 따뜻한 크림 배경
- 포스터 중심 UI

---

## 🚀 실행 방법

프로젝트 코드는 `rewind/` 폴더에 있습니다.

```bash
cd rewind
npm install
```

`rewind/.env` 파일을 만들고 TMDB 읽기 토큰을 넣습니다.

```env
VITE_TMDB_TOKEN=YOUR_TMDB_READ_ACCESS_TOKEN
```

```bash
npm run dev     # 개발 서버
npm run build   # 빌드
npm run lint    # 린트 검사
```

## 📁 폴더 구조

```txt
rewind/src/
├── components/
│   ├── common/
│   ├── era/
│   └── layout/
├── data/
├── hooks/
├── pages/
├── services/
├── types/
├── App.tsx
├── main.tsx
└── index.css
```

---

## 💭 배운 점

- API 요청은 항상 성공하지 않기 때문에 로딩 상태를 함께 설계해야 한다는 점을 배웠습니다.
- 여러 컴포넌트에서 공유하는 상태는 Context로 관리하면 흐름이 단순해진다는 것을 이해했습니다.
- 화면 구성에서는 기능만큼 사용자 흐름과 정보 배치가 중요하다는 점을 느꼈습니다.

## 📌 향후 개선 사항

- 영화 검색 기능
- 장르별 필터
- 예고편 보기
- MY LIST 정렬 기능
- OTT 링크 고도화
