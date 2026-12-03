# 피클 AI 활용 가이드

피클(Pickle) AI 에이전트를 생활에서 쓸모 있는 순서대로 정리한 한 페이지 사이트예요.

- 공개 주소: https://ssongliz-pickle-guide.netlify.app/
- 만든 사람: 송민경(쏭리즈) · https://litt.ly/ssongliz

## 업데이트하는 방법

이 저장소의 main 브랜치에 커밋하면 Netlify가 자동으로 다시 배포해요. 보통 1분 안에 반영돼요.

1. `data/pickle-data.js` 파일을 열고 연필(Edit) 버튼을 눌러요.
2. 바꿀 내용을 고쳐요.
   - 새 실사용 사례: `cases` 배열 끝에 아래 형식으로 한 줄 추가
     `{ "no": 107, "cat": "call", "title": "사례 제목", "note": "", "status": "claim", "author": "스레드아이디", "url": "https://www.threads.com/..." }`
   - `cat` 값: call(전화) · money(해지·요금·환불) · booking(예약·예매) · shopping(장보기) · family(육아·가족·약속) · mail(메일·일정) · docs(서류·행정) · benefit(이벤트·포인트) · work(콘텐츠·업무)
   - `status`: 결과가 확인되지 않았거나 실패한 사례는 `"check"` (주의 섹션에도 자동으로 나와요)
   - 새 요청문 아이디어: `ideas` 배열에 `{ "no", "group", "title", "ask", "tip", "url" }`
   - 순위나 설명을 바꾸려면 `categories`의 `rank`, `why`, `asks`, `caution`을 고쳐요.
3. 맨 위 `"updated"` 날짜를 오늘 날짜로 바꿔요.
4. Commit changes를 누르면 끝이에요.

화면 캡처를 바꾸려면 `images/` 폴더에 파일을 올리고 `screen.img` 이름을 바꿔요. 빨간 상자 위치는 `boxes`의 l(왼쪽)·t(위)·w(너비)·h(높이)를 % 값으로 조정해요.

보안·개인정보와 AI 리터러시 섹션은 자주 바뀌지 않아서 `index.html`에 직접 들어 있어요. 피클 정책이 바뀌면 `id="security"` 부분을 고치고, 출처 줄의 확인 날짜도 바꿔 주세요.

## 파일 구성

- `index.html` 페이지 뼈대, SEO 정보
- `style.css` 디자인
- `app.js` 데이터를 화면에 그리는 코드
- `data/pickle-data.js` 사례·순위·요청문 데이터 (주로 이 파일만 고치면 돼요)
- `images/` 피클 공식 도움말 예시 화면, 대표 이미지

## 출처

- 피클 공식 홈페이지와 도움말: https://pickle.com/ko , https://pickle.com/help (2026.11.30 확인)
- 스레드 공개 게시물 (각 사례의 원문 링크). 게시자 주장 요약이며 독립 검증하지 않았어요.
