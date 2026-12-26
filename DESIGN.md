# 필터 적용 범위

SillyTavern 1.12.0 이상을 대상으로 해. index.js가 #extensionsMenu와 #extensions_settings2 또는 #extensions_settings에 진입점을 붙여. 두 곳에서 같은 호스트 Popup을 열고 extensionSettings의 st-filtering에 적용 범위를 저장해.

화면, 생성 요청, 번역 요청, 저장 원문을 별도 체크박스로 제어해. 저장 원문을 바꿀 때만 확인을 받아. 두 열 안에서 긴 라벨은 줄바꿈하고 터치 환경에서는 라벨 전체 높이를 44px 이상으로 유지해. style.css는 .stf 범위에서 SmartThemeBodyColor와 SmartThemeBorderColor를 따라가. 별도 UI 프레임워크는 쓰지 않아.

모의 호스트에서 테마 전환, 좁은 화면, 반복 열기와 닫기, 번역 요청 분리와 원문 보존을 확인해. 설치된 호스트의 실제 버전과 테마는 별도로 확인해야 해.
