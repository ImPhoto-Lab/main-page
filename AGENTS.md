# Design System & UI Rules

이 프로젝트는 레이아웃 틀을 강제하지 않는 **경량 디자인 파운데이션(토큰 + 원자 부품)**입니다.

## 1. 레이아웃 자유도 원칙 (No Boilerplate Dashboards)
- **고정 대시보드 뼈대 금지**: 모든 페이지를 좌측 사이드바 + 격자 카드(`BentoGrid`)로 짜지 마십시오. 대상 서비스·게임·앱의 목적과 콘텐츠 밀도에 가장 어울리는 고유한 레이아웃을 백지에서 설계하십시오.
- **시각적 위계 확보**: 모든 텍스트를 비슷한 크기로 나열하지 말고, `var(--font-headline)`을 사용한 큰 제목과 여유로운 공간감으로 시선 흐름을 만드십시오.

## 2. 통일해야 할 시각 DNA (`tokens.css` & `#lib/components/ui`)
- **컬러 토큰 준수**: 임의의 원색이나 차가운 기본 Tailwind 색상을 쓰지 말고 `src/lib/styles/tokens.css`의 변수(`--bg-canvas`, `--bg-surface`, `--bg-subtle`, `--primary-fill`, `--secondary-fill`, `--inverted-bg`)를 사용하십시오. 프로젝트 성격에 따라 `data-neutral="cool" | "neutral" | "warm"`으로 그레이 스케일 톤을 선택하고, `tokens.css`의 `[data-palette='...']` 슬롯으로 강조 색상을 연결하십시오.
- **표준 원자 부품 재사용**: 버튼(`Button`), 입력창(`Input`), 슬라이더(`Slider`), 탭(`Tabs`), 뱃지(`Badge`), 아바타 스택(`AvatarStack`), 모달(`Modal`), 알림(`toast.show`)은 반드시 `#lib/components/ui`에서 가져다 쓰십시오.
