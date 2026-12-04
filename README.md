# MIXLAB — Image & Text Studio

사진 위에 문구를 배치해 SNS 게시물, 홍보 포스터, 카드뉴스를 만드는 브라우저 편집기다. PNG와 JPEG를 입력으로 받고 편집 결과를 PNG로 저장한다. HTML, CSS, JavaScript, Canvas API와 LocalStorage로 구현했다. 정적 파일을 제공하는 GitHub Pages의 프로젝트 경로에 배포하도록 구성했다.

## 사용 방법

1. [MIXLAB 공개 편집기](https://kon1911.github.io/mixlab-image-studio/)에 접속한다. 로컬에서는 이 폴더의 index.html을 브라우저로 열거나 정적 HTTP 서버에서 폴더를 제공한다.
2. **이미지 업로드**에서 PNG 또는 JPEG를 선택한다. 이미지 없이도 기본 포스터를 편집할 수 있다.
3. 오른쪽 패널에 문구를 입력한다. 여러 줄 입력, 크기, 색상, 굵기, 정렬, 줄 간격이 실시간으로 반영된다.
4. 마우스나 터치로 캔버스 위의 문구를 옮긴다.
5. 1:1, 4:5, 9:16 중 출력 비율을 선택한다. 배경은 중앙을 기준으로 크롭된다.
6. **PNG 다운로드**를 누른다. 출력 너비는 1080px이고 높이는 비율에 따라 1080·1350·1920px이다.

**템플릿 저장**으로 현재 설정에 이름을 붙이고, 왼쪽 카드에서 불러오기·수정·삭제할 수 있다. JSON 내보내기와 가져오기로 다른 브라우저에 옮길 수 있다. 가져오기에서는 파일 전체를 검증한 후 병합한다. 지원하지 않는 이미지나 잘못된 JSON을 입력하면 원인 안내가 표시된다.

## 캠페인 갤러리

| Phishing Awareness | Password Security | AI Security |
|---|---|---|
| ![피싱 예방 포스터](gallery/01-phishing-awareness.png) | ![비밀번호 보안 포스터](gallery/02-password-security.png) | ![AI 검증 포스터](gallery/03-ai-security.png) |

[예시 템플릿 JSON](examples/mixlab-cybersecurity-templates.json)을 가져온 뒤 [배경 이미지](assets/backgrounds)를 업로드하고 같은 주제의 템플릿을 선택하면 재현할 수 있다.

## 검증과 개인정보

STEP 6 로컬 Chrome에서 극단 입력 12건과 추가 예외 11건이 최종 **23 PASS / 0 FAIL**이었다. 공백만 입력했을 때 말줄임이 그려지던 오류 1건을 수정하고 같은 입력으로 통과를 확인했다. 세 비율 모두 미리보기와 실제 PNG의 픽셀 차이는 0개였다. STEP 8 로컬 검증은 **12개 그룹 PASS**였다.

이미지는 브라우저 안에서 처리하며 설정은 현재 브라우저의 LocalStorage에 저장한다. 템플릿에는 이미지 원본이 들어가지 않는다. 합성 GPS가 있는 JPEG를 세 비율로 내보내 원본 GPS 태그가 전달되지 않는 것을 확인했다. 입력한 이름·문구는 템플릿과 JSON에 남으므로 민감한 개인정보와 인증정보는 입력하지 않는 편이 좋다. 로컬 파일, HTTP 및 공개 HTTPS 사이트는 저장소가 다를 수 있다.

## 보고서

[극단 입력과 수정 전후](TEST_REPORT.md) · [갤러리 제작·재현](GALLERY_REPORT.md) · [이미지 출처·사용 근거](IMAGE_CREDITS.md) · [보안 검증](SECURITY_REPORT.md) · [제출 안내](SUBMISSION_GUIDE.md) · [평가 체크리스트](EVALUATION_CHECKLIST.md) · [STEP 9·10 공개 환경 테스트](PUBLIC_TEST_REPORT.md)

## 한글 글씨체

오른쪽 글씨체 메뉴에서 표본을 보고 서체를 선택한다. 본고딕과 본명조는 굵기를 조절할 수 있고, 나머지 세 서체는 고유 굵기를 사용한다. 기본 글씨체로 초기화하면 이전 포스터를 그대로 재현할 수 있다. 글씨체 선택은 템플릿 및 JSON에 함께 저장된다. [예시 이미지](gallery/font-examples) · [서체 출처](FONT_CREDITS.md) · [검증 기록](FONT_TEST_REPORT.md)

공개 편집기에서 기본 서체와 신규 다섯 서체의 PNG를 각각 세 비율로 내려받았다. 18개 모두 미리보기와 픽셀이 일치했다. [공개 환경 측정 결과](PUBLIC_TEST_REPORT.md)
