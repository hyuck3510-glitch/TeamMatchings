# Render 배포 가이드 (Deployment Guide)

## Neon PostgreSQL + Render 배포 설정

### 1. Render에서 Web Service 생성

1. [Render Dashboard](https://dashboard.render.com/)에 접속
2. "New +" 버튼 클릭 → "Web Service" 선택
3. GitHub 저장소 연결

### 2. 빌드 및 시작 설정

**Build Command:**
```bash
npm install && npm run build
```

**Start Command:**
```bash
npm start
```

**Environment:**
- Node

### 3. 환경 변수 설정 (Environment Variables)

Render Dashboard의 "Environment" 탭에서 다음 환경 변수를 설정:

#### 필수 환경 변수:

**DATABASE_URL**
- Neon PostgreSQL 연결 문자열
- 형식: `postgresql://[user]:[password]@[host]/[database]?sslmode=require`
- Neon Dashboard에서 복사: https://console.neon.tech

**NODE_ENV**
- 값: `production`

**PORT**
- Render가 자동으로 설정 (설정 불필요)

### 4. Neon PostgreSQL 설정

1. [Neon Console](https://console.neon.tech) 접속
2. 새 프로젝트 생성 또는 기존 프로젝트 선택
3. "Connection Details" 섹션에서 연결 문자열 복사
4. 연결 문자열 형식:
   ```
   postgresql://[user]:[password]@[host]/[database]?sslmode=require
   ```
5. 이 문자열을 Render의 DATABASE_URL 환경 변수에 붙여넣기

### 5. 데이터베이스 스키마 마이그레이션

배포 후 처음 한 번만 실행:

Render Dashboard → "Shell" 탭에서 실행:
```bash
npm run db:push
```

또는 로컬에서 production DATABASE_URL로 실행:
```bash
DATABASE_URL="your-neon-connection-string" npm run db:push
```

### 6. 데이터베이스 연결 설정 확인

현재 `server/db.ts`에서 다음과 같이 설정되어 있음:

```typescript
// Neon 연결 설정 (SSL 자동 감지)
const poolConfig = {
  connectionString: databaseUrl,
  ssl: databaseUrl.includes('neon.tech') ? { rejectUnauthorized: false } : undefined,
  connectionTimeoutMillis: 10000,
  idleTimeoutMillis: 30000,
};
```

이 설정은 다음을 자동으로 처리:
- Neon 연결 시 SSL 활성화
- 연결 타임아웃 설정
- Serverless 환경 최적화

### 7. 배포 확인

배포 완료 후:
1. Render Dashboard에서 "Logs" 확인
2. `serving on port [PORT]` 메시지 확인
3. 제공된 URL로 접속하여 애플리케이션 동작 확인

### 8. 문제 해결

#### DATABASE_URL 오류
- Neon 연결 문자열이 올바른지 확인
- `?sslmode=require` 파라미터 포함 여부 확인
- Neon 데이터베이스가 활성 상태인지 확인

#### 테이블이 없다는 오류
- `npm run db:push` 실행 확인
- Render Shell에서 직접 실행

#### 연결 타임아웃
- Neon 데이터베이스 지역과 Render 지역 확인
- 가능한 같은 지역 선택 (예: US East)

### 9. 관리자 계정 생성

배포 후 Render Shell에서:
```bash
# Node.js REPL 실행
node

# 다음 코드 실행:
const bcrypt = require('bcrypt');
const hashedPassword = await bcrypt.hash('your-password', 10);
console.log(hashedPassword);
```

생성된 해시를 사용하여 데이터베이스에 관리자 추가:
```sql
INSERT INTO admins (username, password) 
VALUES ('admin', '[hashed-password]');
```

### 10. 환경별 설정

**Development (Replit):**
- 자동으로 DATABASE_URL 설정됨
- `npm run dev`로 실행

**Production (Render):**
- Neon DATABASE_URL 수동 설정 필요
- `npm start`로 실행
- SSL 자동 활성화
