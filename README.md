
# O-RADS Ultrasound Risk Stratification Calculator (Korean)

이 프로젝트는 **ACR O-RADS (Ovarian-Adnexal Reporting and Data System) US v2022** 표준 가이드라인을 기반으로 개발된 난소 종양 위험도 평가 웹 애플리케이션입니다.

사용자가 일련의 질문에 답하면, 알고리즘이 자동으로 **O-RADS 점수 (0~5)** 와 **악성 위험도**, 그리고 **권장 관리 방안**을 도출합니다. 모든 의료 용어와 인터페이스는 **한국어**로 제공됩니다.

## 🚀 주요 기능 (V2 업데이트 포함)

이 애플리케이션은 최신 표준을 준수하기 위해 다음과 같은 세부적인 판단 로직을 포함하고 있습니다:

1.  **환자 정보 기반 개인화**:
    *   사용자의 시작 단계에서 **폐경 여부(Premenopausal vs Postmenopausal)** 를 먼저 확인하여, 이후 권장 관리 방안(Follow-up 기간, MRI 촬영 여부 등)을 환자 상태에 맞게 제시합니다.

2.  **난소 외 소견 (Extra-ovarian Findings)**:
    *   **복수(Ascites)** 및 **복막 전이(Peritoneal implants)** 여부를 초기에 확인합니다. 해당 소견이 있을 경우 즉시 최고 위험도인 **O-RADS 5**로 분류합니다.

3.  **포괄적인 병변 분류**:
    *   **생리적 소견**: 난포, 황체 등 정상 범주 확인.
    *   **전형적 양성 병변(Classic Benign Lesions)**:
        *   단순 낭종 (Simple Cyst)
        *   출혈성 낭종 (Hemorrhagic Cyst)
        *   자궁내막종 (Endometrioma)
        *   유피낭종 (Dermoid Cyst)
        *   **난관수종 (Hydrosalpinx)** *[V2 추가]*
        *   **복막봉입낭종 (Peritoneal Inclusion Cyst)** *[V2 추가]*
        *   난관주위 낭종 (Paraovarian Cyst)
    *   **형태학적 분류 (Morphology)**:
        *   Unilocular (단방성)
        *   Multilocular (다방성)
        *   Unilocular-solid / Multilocular-solid (고형 성분 포함)
        *   Solid (고형 종괴)
    *   각 형태별로 크기, 내벽의 매끈함/불규칙함, 유두상 돌기 개수, 컬러 도플러 점수(Color Score 1-4)를 종합하여 위험도를 산출합니다.

## 🛠 기술 스택 및 구조

이 프로젝트는 외부 의존성(라이브러리) 없이 순수 웹 표준 기술로만 작성되어, 어떤 브라우저에서도 즉시 실행 가능하고 유지보수가 용이합니다.

*   **HTML5 (`index.html`)**: 시맨틱 마크업 및 Single Page Application (SPA) 형태의 구조.
*   **CSS3 (`style.css`)**: 반응형 카드 UI 디자인, 부드러운 화면 전환 애니메이션, 직관적인 결과 색상 코딩.
*   **JavaScript (`script.js`)**:
    *   내비게이션 관리 (이전 단계로 돌아가기 기능 포함)
    *   동적 문항 렌더링
    *   결과 산출 로직 처리
*   **Data Logic (`data.js`)**:
    *   O-RADS 의사결정 트리가 JSON 객체로 분리되어 있어, 추후 의학적 가이드라인이 변경되더라도 이 파일만 수정하여 로직을 업데이트할 수 있습니다.

## 📂 파일 구조

```
/ORADS
├── index.html        # 메인 진입점
├── style.css         # 스타일 시트
├── script.js         # 앱 로직 및 상태 관리
├── data.js           # O-RADS 의사결정 트리 데이터 (JSON)
├── README.md         # 프로젝트 설명서
├── TASK.md           # 개발 작업 내역
├── WALKTHROUGH.md    # 기능 시연 및 검증 보고서
└── images/           # 워크스루용 스크린샷 이미지
```

## 📝 사용 방법

1.  `index.html` 파일을 웹 브라우저(Chrome, Safari, Edge 등)로 엽니다.
2.  **[검사 시작]** 버튼을 누릅니다.
3.  질문에 따라 환자의 상태 및 초음파 소견을 선택합니다.
    *   폐경 여부 -> 적절성 -> 복수 유무 -> 병변 특성 순으로 진행됩니다.
4.  모든 선택이 끝나면 최종 **O-RADS 점수**와 **관리 방안**이 표시됩니다.

## ⚠️ 주의 사항

본 애플리케이션은 ACR O-RADS 가이드라인을 참고하여 제작된 **보조 도구**입니다. 최종적인 의학적 진단과 처방은 반드시 전문의의 판단에 따라야 합니다.
