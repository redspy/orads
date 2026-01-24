
const oradsData = {
    start: "step_patient_info",
    steps: {
        // 0. Patient Information (Affects Management)
        step_patient_info: {
            id: "step_patient_info",
            question: "환자의 폐경 상태를 선택하세요.",
            description: "폐경 상태에 따라 권장 관리 방안이 달라질 수 있습니다.",
            options: [
                { label: "폐경 전 (Premenopausal)", next: "step_adequacy", setVar: { menopause: false } },
                { label: "폐경 후 (Postmenopausal)", next: "step_adequacy", setVar: { menopause: true } }
            ]
        },

        // 1. Technical Adequacy
        step_adequacy: {
            id: "step_adequacy",
            question: "초음파 영상이 평가하기에 적절한가요?",
            description: "장, 가스, 큰 체구 등으로 인해 난소/병변 관찰이 어려운 경우 '아니오'를 선택하세요.",
            options: [
                { label: "예 (적절함)", next: "step_extra_findings" },
                { label: "아니오 (부적절/평가불가)", logic: { score: "O-RADS 0", risk: "평가 불가", management: "타 영상 검사(MRI 등) 또는 재검 사 필요" } }
            ]
        },

        // 1.5 Extra-ovarian Findings (Ascites, Peritoneal Implants)
        step_extra_findings: {
            id: "step_extra_findings",
            question: "복수(Ascites) 또는 복막 결절/비후가 있습니까?",
            description: "생리적 양의 복수가 아닌 경우 또는 복막 전이 의심 소견",
            options: [
                { label: "예 (복수 또는 복막 병변 있음)", logic: { score: "O-RADS 5", risk: "≥50% 악성 위험", management: "부인종양 전문의 즉시 의뢰 (전이 의심)" } },
                { label: "아니오", next: "step_category_check" }
            ]
        },

        // 2. Category Check (Normal vs Lesion)
        step_category_check: {
            id: "step_category_check",
            question: "관찰되는 병변의 종류를 선택하세요.",
            options: [
                { label: "정상 난소 (병변 없음)", logic: { score: "O-RADS 1", risk: "정상", management: "별도의 조치 불필요" } },
                { label: "난포 (Follicle, ≤3cm)", logic: { score: "O-RADS 1", risk: "생리적 소견", management: "별도의 조치 불필요" } },
                { label: "황체 (Corpus Luteum, ≤3cm)", logic: { score: "O-RADS 1", risk: "생리적 소견", management: "별도의 조치 불필요" } },
                { label: "낭종 또는 기타 병변 있음", next: "step_classic_benign" }
            ]
        },

        // 3. Classic Benign Lesions
        step_classic_benign: {
            id: "step_classic_benign",
            question: "전형적인 양성(Classic Benign) 병변에 해당합니까?",
            description: "단순 낭종, 출혈성 낭종, 유피낭종, 자궁내막종, 난관수종, 복막봉입낭종 등",
            options: [
                { label: "해당사항 없음 (일반 분류로 이동)", next: "step_morphology" },
                { label: "단순 낭종 (Simple Cyst)", next: "step_simple_cyst_size" },
                { label: "출혈성 낭종 (Hemorrhagic Cyst)", next: "step_hemorrhagic_size" },
                { label: "유피낭종 (Dermoid Cyst)", description: "고에코 라인/점, 음향 음영 등", next: "step_dermoid_size" },
                { label: "자궁내막종 (Endometrioma)", description: "균질한 저에코(Ground glass)", next: "step_endometrioma_size" },
                { label: "난관수종 (Hydrosalpinx)", description: "소시지 모양, Waist sign, 불완전 격벽", next: "step_hydrosalpinx_size" },
                { label: "복막봉입낭종 (Peritoneal Inclusion Cyst)", description: "난소 주변, 격벽, 불규칙한 모양(주변 장기 윤곽)", next: "step_inclusion_cyst_size" },
                { label: "난관주위 낭종 (Paraovarian Cyst)", next: "step_simple_cyst_size" }
            ]
        },

        // --- Specific Sizes for Classic Lesions ---
        step_simple_cyst_size: {
            id: "step_simple_cyst_size",
            question: "병변(단순 낭종)의 최대 직경은?",
            options: [
                { label: "< 3cm", logic: { score: "O-RADS 1", risk: "정상/생리적", management: "불필요" } },
                { label: "3cm ~ 10cm", logic: { score: "O-RADS 2", risk: "<1% 악성 위험", management: "증상 없으면 관찰 불필요 (폐경 후: 1년 추적)" } },
                { label: "> 10cm", logic: { score: "O-RADS 3", risk: "1~10% 악성 위험", management: "전문의 상담 또는 MRI" } }
            ]
        },
        step_hemorrhagic_size: {
            id: "step_hemorrhagic_size",
            question: "병변(출혈성 낭종)의 최대 직경은?",
            options: [
                { label: "< 5cm", logic: { score: "O-RADS 2", risk: "<1% 악성 위험", management: "추적 검사 불필요 (폐경 전)" } },
                { label: "≥ 5cm", logic: { score: "O-RADS 3", risk: "1~10% 악성 위험", management: "6-12주 후 추적 검사 또는 MRI" } }
            ]
        },
        step_dermoid_size: {
            id: "step_dermoid_size",
            question: "병변(유피낭종)의 최대 직경은?",
            options: [
                { label: "< 10cm", logic: { score: "O-RADS 2", risk: "<1% 악성 위험", management: "1년마다 추적 검사 진행" } },
                { label: "≥ 10cm", logic: { score: "O-RADS 3", risk: "1~10% 악성 위험", management: "전문의 상담 또는 MRI, 수술 고려" } }
            ]
        },
        step_endometrioma_size: {
            id: "step_endometrioma_size",
            question: "병변(자궁내막종)의 최대 직경은?",
            options: [
                { label: "< 10cm", logic: { score: "O-RADS 2", risk: "<1% 악성 위험", management: "1년마다 추적 검사 (증상 시 치료)" } },
                { label: "≥ 10cm", logic: { score: "O-RADS 3", risk: "1~10% 악성 위험", management: "전문의 상담 또는 MRI, 수술 고려" } }
            ]
        },
        step_hydrosalpinx_size: {
            id: "step_hydrosalpinx_size",
            question: "병변(난관수종)의 최대 직경은?",
            options: [
                { label: "< 10cm", logic: { score: "O-RADS 2", risk: "<1% 악성 위험", management: "1년마다 추적 검사 또는 임상적 판단" } },
                { label: "≥ 10cm", logic: { score: "O-RADS 3", risk: "1~10% 악성 위험", management: "전문의 상담" } }
            ]
        },
        step_inclusion_cyst_size: {
            id: "step_inclusion_cyst_size",
            question: "병변(복막봉입낭종)의 최대 직경은?",
            options: [
                { label: "< 10cm", logic: { score: "O-RADS 2", risk: "<1% 악성 위험", management: "임상적 판단에 따른 추적 관찰" } },
                { label: "≥ 10cm", logic: { score: "O-RADS 3", risk: "1~10% 악성 위험", management: "전문의 상담" } }
            ]
        },


        // 4. Morphology Classification (General)
        step_morphology: {
            id: "step_morphology",
            question: "병변의 형태학적 분류(Morphology)를 선택하세요.",
            description: "고형 성분이란? 화이트볼(White ball)이나 반사체(Echogenic foci)가 아닌, 실제 조직(Tissue)을 의미합니다.",
            options: [
                { label: "단방성 낭종 (Unilocular cyst)", next: "step_unilocular_detail" },
                { label: "고형 성분이 있는 단방성 (Unilocular-solid)", next: "step_unilocular_solid_detail" },
                { label: "다방성 낭종 (Multilocular cyst)", next: "step_multilocular_detail" },
                { label: "고형 성분이 있는 다방성 (Multilocular-solid)", next: "step_multilocular_solid_detail" },
                { label: "고형 종괴 (Solid mass, >80% solid)", next: "step_solid_detail" }
            ]
        },

        // --- Details per Morphology ---

        // A. Unilocular (No solid part)
        step_unilocular_detail: {
            id: "step_unilocular_detail",
            question: "단방성 낭종의 내부 및 벽 상태는?",
            options: [
                { label: "내용물이 맑음(무에코) + 매끈한 벽", next: "step_simple_cyst_size" },
                { label: "비무에코성 내용물(Non-anechoic) + 매끈한 벽", description: "저에코 또는 음향 음영 없는 내부 에코", next: "step_unilocular_non_anechoic" },
                { label: "불규칙한 벽 (Irregular wall)", logic: { score: "O-RADS 3", risk: "1~10% 악성 위험", management: "전문의 상담 및 MRI/추적관찰" } }
            ]
        },
        step_unilocular_non_anechoic: {
            id: "step_unilocular_non_anechoic",
            question: "크기는?",
            options: [
                { label: "< 10cm", logic: { score: "O-RADS 3", risk: "1~10% 악성 위험", management: "전문의 상담 (비티피적 양상)" } },
                { label: "≥ 10cm", logic: { score: "O-RADS 3", risk: "1~10% 악성 위험", management: "전문의 상담/MRI" } }
            ]
        },

        // B. Multilocular (No solid part)
        step_multilocular_detail: {
            id: "step_multilocular_detail",
            question: "다방성 낭종의 세부 특징을 선택하세요.",
            options: [
                { label: "매끈한 내벽 + 크기 < 10cm + CS 1-3", logic: { score: "O-RADS 3", risk: "1~10% 악성 위험", management: "MRI 또는 전문의 의뢰" } },
                { label: "매끈한 내벽 + 크기 ≥ 10cm + CS 1-3", logic: { score: "O-RADS 4", risk: "10~50% 악성 위험", management: "부인종양 전문의 의뢰" } },
                { label: "매끈한 내벽 + CS 4 (매우 강한 혈류)", logic: { score: "O-RADS 4", risk: "10~50% 악성 위험", management: "부인종양 전문의 의뢰" } },
                { label: "불규칙한 내벽/격벽 (Irregular septation)", logic: { score: "O-RADS 4", risk: "10~50% 악성 위험", management: "부인종양 전문의 의뢰" } }
            ]
        },

        // C. Unilocular-Solid
        step_unilocular_solid_detail: {
            id: "step_unilocular_solid_detail",
            question: "단방성 고형 병변의 특징(유두상 돌기 및 혈류)은?",
            options: [
                { label: "유두상 돌기 0개 (격벽/벽의 고형화)", next: "step_us_color" },
                { label: "유두상 돌기 1~3개", next: "step_us_papillary_low" },
                { label: "유두상 돌기 ≥ 4개", logic: { score: "O-RADS 5", risk: "≥50% 악성 위험", management: "부인종양 전문의 즉시 의뢰" } }
            ]
        },
        step_us_color: {
            id: "step_us_color",
            question: "고형 성분의 혈류 점수(Color Score, CS)는?",
            options: [
                { label: "CS 1 (혈류 없음)", logic: { score: "O-RADS 3", risk: "1~10% 악성 위험", management: "전문의 상담" } },
                { label: "CS 2 (약한 혈류)", logic: { score: "O-RADS 4", risk: "10~50% 악성 위험", management: "부인종양 전문의 상담" } },
                { label: "CS 3~4 (강한 혈류)", logic: { score: "O-RADS 5", risk: "≥50% 악성 위험", management: "부인종양 전문의 즉시 의뢰" } }
            ]
        },
        step_us_papillary_low: {
            id: "step_us_papillary_low",
            question: "유두상 돌기(1~3개)가 있는 경우 혈류 점수는?",
            options: [
                { label: "모든 Color Score", logic: { score: "O-RADS 4", risk: "10~50% 악성 위험", management: "부인종양 전문의 상담" } }
            ]
        },

        // D. Multilocular-Solid
        step_multilocular_solid_detail: {
            id: "step_multilocular_solid_detail",
            question: "다방성 고형 병변의 혈류 점수(CS)는?",
            options: [
                { label: "CS 1~2 (없거나 약함)", logic: { score: "O-RADS 4", risk: "10~50% 악성 위험", management: "부인종양 전문의 상담" } },
                { label: "CS 3~4 (보통~강함)", logic: { score: "O-RADS 5", risk: "≥50% 악성 위험", management: "부인종양 전문의 즉시 의뢰" } }
            ]
        },

        // E. Solid
        step_solid_detail: {
            id: "step_solid_detail",
            question: "고형 종괴(>80% solid)의 외곽선(Contour)은?",
            options: [
                { label: "매끈함 (Smooth outer contour)", next: "step_solid_smooth_color" },
                { label: "불규칙함 (Irregular outer contour)", logic: { score: "O-RADS 5", risk: "≥50% 악성 위험", management: "부인종양 전문의 즉시 의뢰" } }
            ]
        },
        step_solid_smooth_color: {
            id: "step_solid_smooth_color",
            question: "매끈한 고형 종괴의 혈류 점수(CS)는?",
            options: [
                { label: "CS 1 (혈류 없음)", logic: { score: "O-RADS 3", risk: "1~10% 악성 위험", management: "전문의 상담" } },
                { label: "CS 2~3 (약함~중등도)", logic: { score: "O-RADS 4", risk: "10~50% 악성 위험", management: "부인종양 전문의 상담" } },
                { label: "CS 4 (매우 강함)", logic: { score: "O-RADS 5", risk: "≥50% 악성 위험", management: "부인종양 전문의 즉시 의뢰" } }
            ]
        }
    }
};
