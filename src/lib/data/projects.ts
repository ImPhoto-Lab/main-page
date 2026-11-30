export interface ProjectAction {
	label: string;
	href: string;
}

export interface ProjectItem {
	id: string;
	status: string;
	category: string;
	period?: string;
	title: string;
	description: string;
	tags: string[];
	primaryAction: ProjectAction;
	secondaryAction?: ProjectAction;
}

/**
 * 현재 메인 페이지 우측 '현재 진행중' 영역에 노출할 프로젝트 목록입니다.
 * 행사·이벤트 기간이 종료되면 이 배열을 비우고(`[]`),
 * 아래 `archivedProjects`로 옮기면 자동으로 아카이브 섹션에 표시됩니다.
 */
export const featuredProjects: ProjectItem[] = [
	{
		id: 'stamp-tour',
		status: 'LIVE',
		category: 'FESTIVAL',
		title: '스탬프 투어 (Stamp Tour)',
		description:
			'축제 및 행사를 위한 실시간 디지털 스탬프 투어 & QR 리워드 플랫폼입니다. 부스 방문 인증 및 실시간 스탬프 적립을 경험해보세요.',
		tags: ['실시간 동기화', 'QR 스캐너', '권한별 포털'],
		primaryAction: {
			label: '스탬프 투어 시작하기',
			href: 'https://stamp-test.imphoto.dev'
		},
		secondaryAction: {
			label: '운영진 포털',
			href: 'https://stamp-test.imphoto.dev/portal.html'
		}
	},
	{
		id: 'hoyo-quiz',
		status: 'LIVE',
		category: 'QUIZ',
		title: 'HoYo Quiz',
		description:
			'원신, 붕괴: 스타레일, 젠레스 존 제로 플레이어블 캐릭터 도감 맞추기 퀴즈입니다. 실루엣 및 블라인드 모드를 지원합니다.',
		tags: ['원신', '붕괴: 스타레일', '젠레스 존 제로', '실루엣 모드'],
		primaryAction: {
			label: '퀴즈 시작하기',
			href: 'https://quiz.imphoto.dev'
		}
	}
];

/**
 * 종료된 프로젝트나 상시 공개 프로젝트를 모아두는 아카이브 목록입니다.
 * 항목이 1개 이상 추가되면 메인 페이지 하단에 '아카이브' 섹션이 자동으로 나타납니다.
 * 예:
 * {
 *   id: 'stamp-tour',
 *   status: 'ARCHIVED',
 *   category: 'FESTIVAL',
 *   period: '2026',
 *   title: '스탬프 투어 (Stamp Tour)',
 *   description: '...',
 *   tags: ['실시간 동기화', 'QR 스캐너'],
 *   primaryAction: { label: '자세히 보기', href: 'https://...' }
 * }
 */
export const archivedProjects: ProjectItem[] = [];
