# SY Insights 웹사이트

syinsights.com 정적 웹사이트임. 국문(`/`)과 영문(`/en/`) 두 언어로 구성됨.
Astro로 만들었고, AWS Amplify Hosting에 배포하는 것을 기준으로 함.

---

## Ⅰ. 문구 직접 수정하기

사이트 문구는 모두 아래 파일에 모여 있음. 따옴표 안 글자만 고치면 됨.

| 고칠 내용 | 파일 |
| --- | --- |
| 국문 페이지 전체 문구 | `src/content/ko.yaml` |
| 영문 페이지 전체 문구 | `src/content/en.yaml` |
| 이메일, 전화, 주소, 문의 양식 전송 주소 | `src/content/site.yaml` |
| 색상 (포인트 색 등) | `src/styles/global.css` 맨 위 `:root` |
| 사진 | `public/images/` (같은 파일명으로 바꿔 넣으면 교체됨) |

**GitHub 웹에서 고치는 방법**
1. GitHub 저장소에서 고칠 파일을 엶
2. 오른쪽 위 연필 아이콘(Edit) 클릭
3. 문구 수정 후 아래 **Commit changes** 클릭
4. 1~3분 뒤 사이트에 자동 반영됨 (Amplify가 자동으로 다시 빌드함)

**주의 사항**
- 줄 앞의 공백(들여쓰기)은 그대로 둬야 함. 공백이 바뀌면 빌드가 실패함
- 문구 안에서 줄을 바꾸려면 `\n`을 넣음. 예: `"첫 줄\n둘째 줄"`
- 문구 안에 큰따옴표(`"`)를 쓰려면 앞에 `\`를 붙임. 예: `"그는 \"좋다\"고 함"`
- 빌드가 실패하면 사이트는 직전 정상 버전으로 유지됨. Amplify 콘솔의 빌드 로그에서 원인을 확인할 수 있음

**대표자 소개 추가**
- `ko.yaml`, `en.yaml`의 `about_page` → `founder` 항목에 `name`, `role`, `bio`를 채우면 회사소개 페이지에 자동으로 표시됨
- 비워 두면 표시되지 않음

**일정 숫자 넣기**
- 현재 "필드 종료 직후"처럼 숫자 없이 표현되어 있음
- 확정되면 `home.why`, `home.faq`, `steps` 항목 문구에 "필드 종료 후 3영업일 내"처럼 넣으면 됨

## Ⅱ. 인사이트 글 추가하기

1. `src/content/insights/ko/` 폴더에 새 파일 생성 (예: `my-new-post.md`)
2. 아래 형식으로 작성

```markdown
---
title: "글 제목"
date: "2026-12-01"
summary: "목록에 보일 한 줄 요약"
---

본문을 씀. ## 로 시작하면 소제목이 됨.
```

3. 영문 글은 `src/content/insights/en/`에 **같은 파일명**으로 만들면 언어 전환 버튼이 서로 연결됨
4. 파일명이 주소가 됨. 예: `my-new-post.md` → `syinsights.com/insights/my-new-post/`

## Ⅲ. 문의 양식

- 기본 상태: "문의 보내기"를 누르면 방문자의 메일 프로그램이 열리고, 입력 내용이 contact@syinsights.com으로 채워짐
- 메일 프로그램 없이 바로 접수되게 하려면 Formspree 같은 양식 서비스에 가입하고, 받은 주소를 `site.yaml`의 `form_endpoint`에 넣으면 됨

## Ⅳ. AWS 배포 절차 (최초 1회)

### 1. GitHub에 올리기
- GitHub에서 새 저장소(Private) 생성: 예 `syinsights-website`
- 이 폴더 전체를 올림

### 2. AWS Amplify 연결
1. AWS 콘솔 → **AWS Amplify** → **Create new app**
2. **GitHub** 선택 → 저장소와 `main` 브랜치 선택
3. 빌드 설정은 저장소의 `amplify.yml`을 자동 인식함 (수정 불필요)
4. **Save and deploy** → 완료되면 `https://main.xxxx.amplifyapp.com` 임시 주소로 확인

### 3. 리다이렉트 설정
- Amplify 앱 → **Hosting → Rewrites and redirects** → **Manage redirects** → JSON 편집
- `deploy/amplify-redirects.json` 내용을 붙여 넣고 저장
- 기존 WordPress 주소(옛 블로그 글, 로그인 주소 등)가 새 페이지로 연결되고, 없는 주소는 404 페이지로 감

### 4. 도메인 연결 (Cloudflare DNS)
도메인 등록은 가비아, DNS 관리는 Cloudflare에서 하고 있음. 가비아는 건드릴 필요 없음.

1. Amplify 앱 → **Hosting → Custom domains** → **Add domain** → `syinsights.com` 입력
2. Amplify가 보여 주는 레코드를 Cloudflare DNS 화면에 추가
   - SSL 인증용 CNAME 1개 (`_xxxx.syinsights.com`)
   - 루트(`syinsights.com`)와 `www`를 Amplify 주소(`xxxx.cloudfront.net`)로 향하게 하는 CNAME
3. 이때 Cloudflare 프록시는 **DNS only(회색 구름)**로 설정
4. Amplify 화면에서 상태가 **Available**이 되면 전환 완료

**절대 건드리지 말 것:** Cloudflare의 MX 레코드와 메일 관련 TXT 레코드. contact@syinsights.com 메일 수신에 쓰임.

### 5. 전환 후 정리
- 며칠간 새 사이트를 지켜본 뒤 이상이 없으면 Lightsail 인스턴스의 **스냅샷**을 만들어 둔 다음 인스턴스를 삭제함 (요금 중단)
- 문제가 생기면 Cloudflare의 루트·www 레코드를 이전 Lightsail IP로 되돌리면 몇 분 안에 원래 사이트로 돌아감
- Google Search Console과 네이버 서치어드바이저에 `https://syinsights.com/sitemap.xml`을 제출함 (인증 태그는 새 사이트에도 그대로 들어 있음)

## Ⅴ. 개발자용

```bash
npm install
npm run dev      # http://localhost:4321 에서 미리보기
npm run build    # dist/ 폴더에 정적 파일 생성
```

| 경로 | 내용 |
| --- | --- |
| `src/pages/` | URL 구조 (국문은 루트, 영문은 `en/`) |
| `src/components/views/` | 페이지별 화면 구성 (국문·영문 공용) |
| `src/layouts/Base.astro` | 공통 헤더, 푸터, SEO 태그 |
| `src/i18n.ts` | 언어별 문구 불러오기, 주소 생성 |
