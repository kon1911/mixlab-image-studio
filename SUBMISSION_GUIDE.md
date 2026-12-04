# MIXLAB 과제 제출 안내

## 제출란 작성용

**결과물 URL** — [MIXLAB 열기](https://kon1911.github.io/mixlab-image-studio/)  
**저장소 URL** — [kon1911/mixlab-image-studio](https://github.com/kon1911/mixlab-image-studio)  
**소스 URL** — 배포 버전과 대조한 전체 SHA의 tree URL은 커밋 확정 후 제공한 최종 제출 문구에서 복사한다.

1. **어디로 가나요?** 결과물 URL을 브라우저에서 엽니다. MIXLAB 편집기와 중앙 캔버스가 보입니다.
2. **무엇을 하나요?** PNG나 JPEG를 업로드하고 문구, 색상, 크기, 위치를 수정합니다. 비율을 바꿔 PNG를 내려받고, 템플릿 저장과 JSON 내보내기·가져오기를 시험합니다.
3. **무엇이 보이면 통과인가요?** 이미지에 문구가 즉시 반영되고 PNG의 문구와 위치가 미리보기와 일치합니다. 새로고침 후에도 템플릿 목록에서 저장한 설정을 불러올 수 있습니다.
4. **안 될 때 무엇이 보이나요?** 지원하지 않는 이미지와 문법이 잘못된 JSON은 거부 사유를 표시하고, 기존 편집 내용과 저장 템플릿을 유지합니다.

## AI와 나의 판단 · 사용자 검토용 3줄

- AI에게 맡긴 일 — 편집기 구현, 브라우저 자동 시험, 포스터 제작과 검증 기록 초안을 맡겼습니다.
- 내가 정한 일 — 단계별 결과를 확인한 후 다음 단계를 요청하고, 미리보기와 PNG 일치 및 직접 제작한 캠페인 배경을 요구했습니다.
- AI 제안을 따르지 않은 일 — 대화에서 확인된 거절 사례가 없습니다. 제출 전 본인이 실제 사례의 유무를 확인합니다.

## 제출 증거

[STEP 9 편집 화면](step9-evidence/editor.png) · [완성 포스터 3장](gallery) · [설정 JSON](examples/mixlab-cybersecurity-templates.json) · [극단 입력 보고서](TEST_REPORT.md) · [수정 전](step6-evidence/before-whitespace.png) / [수정 후](step6-evidence/after-whitespace.png) · [PNG 비교](step6-evidence/comparison) · [이미지 출처](IMAGE_CREDITS.md) · [보안](SECURITY_REPORT.md) · [평가표](EVALUATION_CHECKLIST.md)

## 공개 환경 시험

[공개 환경 최종 테스트](PUBLIC_TEST_REPORT.md)에서 STEP 9의 Chrome·Edge 결과와 STEP 10의 공개 서체·편집 검사 결과를 확인할 수 있다.

## STEP 10 공개 버전 재현

위 결과물 URL을 로그인 없이 열고 글씨체 메뉴에서 주아체를 선택한다. 한글 문구를 입력하고 세로 비율로 바꿔 PNG를 내려받는다. 템플릿에 저장한 뒤 새로고침해 주아체가 복원되는지 확인한다. [서체별 예시](gallery/font-examples) · [검증 보고서](FONT_TEST_REPORT.md)
