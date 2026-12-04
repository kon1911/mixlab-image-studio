# STEP 10 글씨체 검증 보고서

2026-12-04 · Windows · 로컬 파일로 실행 · Chrome 158.0.8127.107 및 Microsoft Edge 158.0.4370.45. 모바일은 390 × 844 뷰포트와 터치 입력을 사용했다.

## 미리보기와 실제 파일

각 서체에서 배경과 문구를 편집한 뒤 세 비율을 선택하고 MIXLAB의 PNG 다운로드 버튼을 눌렀다. 디스크에 저장된 PNG를 다시 디코딩해 같은 편집 상태의 Canvas와 좌표별 RGBA 네 채널을 비교했다. 비교에는 신규 서체의 로딩 완료와 같은 문자열의 기본 서체 대비 측정 너비 차이를 별도로 확인했다. 아래 숫자는 차이가 있는 픽셀 개수다. [원시 측정 결과](step10-evidence/pixels.json)

| 서체 | 1080 × 1080 | 1080 × 1350 | 1080 × 1920 | 예시 PNG |
|---|---:|---:|---:|---|
| 기존 기본 | 0 | 0 | 0 | 기존 캠페인 3장 재현 |
| Noto Sans KR | 0 | 0 | 0 | [본고딕 예시](gallery/font-examples/noto-sans-kr.png) |
| Noto Serif KR | 0 | 0 | 0 | [본명조 예시](gallery/font-examples/noto-serif-kr.png) |
| Black Han Sans | 0 | 0 | 0 | [검은고딕 예시](gallery/font-examples/black-han-sans.png) |
| Jua | 0 | 0 | 0 | [배민 주아체 예시](gallery/font-examples/jua.png) |
| Nanum Pen Script | 0 | 0 | 0 | [나눔손글씨 펜 예시](gallery/font-examples/nanum-pen-script.png) |

## 요청한 브라우저 검사

23개 항목 PASS, 0개 FAIL. Edge 결과는 22번에만 집계했다. 브라우저 오류를 재현하기 위해 12번에서 글씨체 요청 하나를 의도적으로 차단했다.

| ID | 실제 확인 내용 | 결과 |
|---|---|---|
| 01 | 5종을 각각 선택하고 FontFace 로딩 상태 및 기본 서체 대비 글자 폭 차이 확인 | PASS |
| 02 | 기본 서체에서 편집 시작, 신규 서체에서 기본으로 초기화 | PASS |
| 03 | 메뉴를 열고 원본으로 제작한 다섯 표본의 이미지 디코딩 및 화면 확인 | PASS |
| 04 | 한글·영문·숫자 혼합 입력 | PASS |
| 05 | 이모지와 기호를 포함한 문구 입력, 유니코드 경계 검사 | PASS |
| 06 | 각 신규 서체에서 두 줄 문구 렌더링 | PASS |
| 07 | 각 신규 서체에서 긴 문장 줄바꿈과 캔버스 높이 제한 | PASS |
| 08 | 서체가 적용된 문구를 마우스로 이동하고 최종 위치 측정 | PASS |
| 09 | 크기와 색상 입력 후 캔버스 변경 확인 | PASS |
| 10 | 실제 굵기 범위와 단일 굵기 비활성 처리, 가변 서체로 전환 시 800 복원 | PASS |
| 11 | 두 서체를 연속 선택한 뒤 마지막 선택 적용 | PASS |
| 12 | 로딩 중 다운로드 잠금, 요청 차단 시 기존 서체 유지 및 오류 안내, 재시도 | PASS |
| 13 | 주아체 템플릿을 저장한 뒤 불러오기 | PASS |
| 14 | 나눔손글씨 펜으로 수정 후 삭제 | PASS |
| 15 | 새로고침 및 Chrome 프로세스 종료·재실행 후 저장한 글씨체 복원 | PASS |
| 16 | 실제 다운로드한 JSON에서 fontId 확인 후 재가져오기 | PASS |
| 17 | 이전 캠페인 JSON을 가져오고 기본 fontId를 명시한 같은 파일의 중복 처리 | PASS |
| 18 | 허용 목록에 없는 외부 URL 형태의 ID 거부, 저장 데이터 및 캔버스 유지 | PASS |
| 19 | 기존 배경과 STEP 7 템플릿으로 포스터 3장 복원, 각각 원본과 픽셀 차이 0 | PASS |
| 20 | 6종 × 3비율 PNG 실측 18건 | PASS |
| 21 | 390px 화면에서 터치로 글씨체 선택, 모바일 문구 편집 및 드래그 | PASS |
| 22 | Edge에서 로컬 본고딕 로딩, 이미지 업로드·교체 및 글꼴 편집, 터치 드래그 | PASS |
| 23 | 로컬 편집·서체 변경·템플릿 입출력에서 외부 요청, 예외, 콘솔 오류 집계 | PASS |

[서체·JSON 검사](step10-evidence/font-checks.json) · [Edge 로그](step10-evidence/edge.txt) · [메뉴 화면](step10-evidence/font-menu.png) · [모바일 화면](step10-evidence/mobile.png) · [예시 모음](step10-evidence/examples.png)

## 회귀 및 개인정보 검사

- STEP 6의 극단 입력 12건과 추가 예외 11건을 새로 실행했다. 공백, 유니코드, 손상 이미지, 고해상도 업로드, 파일 교체 경합, 저장 공간 오류, 잘못된 JSON을 확인했다. [실행 기록](step10-evidence/extremes.txt)
- PNG/JPEG 교체, 편집과 드래그, 세 비율, CRUD, 새로고침과 재실행, JSON 입출력을 확인했다. 이미지 원본과 업로드 이름은 저장 설정에 포함되지 않았다. [회귀 기록](step10-evidence/regression.txt) · [저장 필드](step10-evidence/storage.json)
- 합성 GPS가 있는 시험용 JPEG를 세 비율로 내려받았다. PNG 청크에 EXIF와 텍스트 메타데이터가 없었다. 로컬 작업 중 외부 HTTP·WebSocket 요청은 0건이었다. [메타데이터 검사](step10-evidence/metadata.json) · [요청 집계](step10-evidence/network.json)

공개 후보의 텍스트에서 계정 경로·연락처·위치·인증정보 패턴을 검사했다. 검출 후보를 확인한 결과 기존 공개 GitHub 계정명, URL 표기, 정규식, 숫자가 있는 일반 문장이었다. 공개 PNG 51개의 메타데이터 청크도 검사했다. 글꼴 바이너리는 공식 원본과 문자 매핑·이름 테이블을 대조했고, 나눔손글씨 펜은 원본 바이트도 일치했다. [폰트 무결성 기록](step10-evidence/font-integrity.json)

## 수정과 검증 범위

원본 가변축을 확인한 결과 본명조의 최솟값은 200이었다. 메뉴·CSS·JSON 검증에 이 범위를 반영했다. 예시 제작 과정에서는 스포츠 배경의 앰퍼샌드를 SVG에서 이스케이프했다. 테스트에서는 저장 대화상자가 실제로 닫힌 뒤 내보내기 버튼을 누르도록 동기화했다.

위 결과는 로컬 검증 기록이다. 실제 iOS·Android 단말, Safari 및 Firefox는 미검증이다.

## STEP 10 공개 HTTPS 재시험

2026-12-04에 새 시크릿 세션에서 같은 18개 조합을 다시 다운로드해 모두 0픽셀 차이를 확인했다. 신규 서체마다 로딩 완료와 기본 서체 대비 측정 폭 차이를 확인했다. [공개 서체 측정값과 회귀 테스트](PUBLIC_TEST_REPORT.md)
