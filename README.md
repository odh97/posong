## ✅ 프로젝트 시작 시 작업 필요

### 에러 처리 (`src/common/lib/axios.ts`)

- API 서버의 에러 응답 형식(예: `{ code, message }`)에 맞춰 공통 에러 객체로 변환
- 401 토큰 만료 시 재발급 또는 로그인 이동, 403 권한 없음 처리
- 네트워크 오류·timeout 시 보여줄 공통 메시지

### 배포 (`next.config.ts`)

- 정적 배포(S3, CDN 등): `output: 'export'` + `images.unoptimized: true`
- Node 서버 배포(pm2, Docker 등): `output: 'standalone'` + 실행 스크립트, CI/CD 구성
- 하위 경로로 서비스할 때: `basePath`
- 배포 환경별 env 파일(`.env.production` 등) 값 확인

---
