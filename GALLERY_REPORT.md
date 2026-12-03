# MIXLAB 캠페인 갤러리 검증 보고서

2026-12-03 · Windows · Chrome 158.0.8127.107 · 전용 로컬 브라우저 프로필

## 결과물

| 포스터 및 프로젝트명 | 적용 문구 | 템플릿 · 비율 · 해상도 | PNG 열기 | 미리보기 차이 | 복원 차이 | 판정 |
|---|---|---|---|---:|---:|---|
| [THINK BEFORE YOU CLICK](gallery/01-phishing-awareness.png) | 의심스러운 링크,<br>클릭하기 전에 한 번 더. | Phishing Awareness · 1:1 · 1080 × 1080 | 성공 | 0픽셀 | 0픽셀 | PASS |
| [LOCK YOUR DIGITAL LIFE](gallery/02-password-security.png) | 당신의 비밀번호는<br>안전한가요? | Password Security · 4:5 · 1080 × 1350 | 성공 | 0픽셀 | 0픽셀 | PASS |
| [TRUST LESS. VERIFY MORE.](gallery/03-ai-security.png) | AI를 믿기 전에,<br>한 번 더 검증하세요. | AI Security · 9:16 · 1080 × 1920 | 성공 | 0픽셀 | 0픽셀 | PASS |

세 포스터는 네이비 배경, 64px 좌측 기준선, MIXLAB 상단 표기와 시리즈 푸터를 공유한다. 피싱 포스터는 봉투 위에 방패를 겹쳐 링크 검사라는 행동을 표현하고 하단에 행동 문구를 두었다. 비밀번호 포스터는 질문을 상단에 크게 배치하고 보라색 자물쇠로 시선을 내린다. AI 포스터는 세로 공간을 따라 두뇌의 신호가 회로를 거쳐 하단 검증 문구로 이어지게 했다.

## 실제 제작과 확인

1. 직접 생성한 배경 PNG를 각각 MIXLAB 파일 입력에서 업로드하고 왼쪽 패널에서 해당 비율을 선택했다.
2. 편집기의 단일 텍스트 입력란에 두 줄의 원문을 입력했다. 색상 #F2F8FF, Bold 700, 왼쪽 정렬, 줄 간격 1.2를 적용했다. 크기는 순서대로 74·92·90px이다. 실제 마우스 드래그로 문구 왼쪽 상단을 각각 약 (64, 745), (64, 203), (64, 1412)에 배치했다.
3. 저장 모달에서 사용자 템플릿을 만들었다. 편집 화면과 미리보기 비트맵을 보관하고 PNG 다운로드 버튼을 클릭했다. 저장된 파일의 바이트를 그대로 지정된 갤러리 이름으로 복사했다.
4. 각 파일을 Chrome 이미지 디코더로 다시 열어 치수를 확인했다. 모든 RGBA 픽셀을 미리보기와 비교했다. 세 결과 모두 정확히 두 줄이고 말줄임이 없었으며, 텍스트 상자 전체가 캔버스 안에 있었다. 실제 PNG를 모아 육안으로 문구, 대비와 구도를 확인했다.
5. JSON 내보내기 버튼으로 템플릿 3개를 한 파일에 저장했다. 전용 프로필의 저장 목록을 비우고 페이지를 다시 연 뒤 JSON을 가져왔다. 각 배경을 다시 업로드하고 대응 템플릿을 클릭해 원래 다운로드 파일과 전체 픽셀을 재비교했다.

## 재현 자료

[MIXLAB](index.html)의 왼쪽 패널에서 [JSON 파일](examples/mixlab-cybersecurity-templates.json)을 가져온다. 아래 배경을 업로드하고 같은 행의 템플릿을 선택하면 된다. 픽셀 일치는 위 Chrome 및 시스템 글꼴 환경에서 측정한 값이다.

| 템플릿 | 배경 | 편집기 화면 | 원본 미리보기 |
|---|---|---|---|
| Phishing Awareness | [배경 PNG](assets/backgrounds/01-phishing-background.png) | [화면 캡처](step7-evidence/01-phishing-awareness-editor.png) | [미리보기 PNG](step7-evidence/01-phishing-awareness-preview.png) |
| Password Security | [배경 PNG](assets/backgrounds/02-password-background.png) | [화면 캡처](step7-evidence/02-password-security-editor.png) | [미리보기 PNG](step7-evidence/02-password-security-preview.png) |
| AI Security | [배경 PNG](assets/backgrounds/03-ai-background.png) | [화면 캡처](step7-evidence/03-ai-security-editor.png) | [미리보기 PNG](step7-evidence/03-ai-security-preview.png) |

[실측 치수·텍스트 경계·픽셀 비교 기록](step7-evidence/verification.json) · [제작 방식 및 이미지 사용 근거](IMAGE_CREDITS.md) · [다운로드 결과 모아보기](step7-evidence/gallery-preview.png)
