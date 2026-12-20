import { LinkPath } from "./links";

export enum PageTitle {
  HOME = "💒 사랑의교회 제자훈련️ ❤️",
  ALL_VERSES = "📖 전체 암송구절",
  BY_WEEK = "🌈 제자훈련 주차별\n 말씀 보기",
  TEST_RANDOM_EACH = "☝️ 한 말씀씩 암송 하기",
  TEST_ALL = "📝 전체 암송 시험",
  GUEST_BOARD = "📜 방명록",
  XEE_VERSES = "✝️ XEE 말씀 구절",
  VERSES_72 = "📚 주제별 72구절",
  VERSES_72_A = "A. 새로운 삶",
  VERSES_72_B = "B. 그리스도를 전파함",
  VERSES_72_C = "C. 하나님을 의뢰함",
  VERSES_72_D = "D. 그리스도 제자의 자격",
  VERSES_72_E = "E. 그리스도를 닮아감",
  VERSES_72_F = "F. 온전한 인격",
  DAILY_MEDITATION = "🕊️ 오늘의 묵상",
}

export enum PageSubTitle {
  HOME = "대학 4부 드림이 제자훈련 암송시험 준비",
  ALL_VERSES = "전체 암송구절 보기",
  BY_WEEK = "주차별로 말씀 보기",
  TEST_RANDOM_EACH = "",
  TEST_ALL = "",
  GUEST_BOARD = "❤️ 사랑을 담아 하고싶은 말을 적어보아요 ❤️",
  XEE_VERSES = "XEE 말씀 구절 보기",
  VERSES_72 = "주제별 72구절 보기",
  DAILY_MEDITATION = "주님은 나의 최고봉 · 개역개정",
}

export const titleByLinkPath = new Map<LinkPath, PageTitle>([
  [LinkPath.HOME, PageTitle.HOME],
  [LinkPath.ALL_VERSES, PageTitle.ALL_VERSES],
  [LinkPath.BY_WEEK, PageTitle.BY_WEEK],
  [LinkPath.GUEST_BOARD, PageTitle.GUEST_BOARD],
  [LinkPath.TEST_RANDOM_EACH, PageTitle.TEST_RANDOM_EACH],
  [LinkPath.TEST_ALL, PageTitle.TEST_ALL],
  [LinkPath.XEE_VERSES, PageTitle.XEE_VERSES],
  [LinkPath.VERSES_72, PageTitle.VERSES_72],
  [LinkPath.VERSES_72_A, PageTitle.VERSES_72_A],
  [LinkPath.VERSES_72_B, PageTitle.VERSES_72_B],
  [LinkPath.VERSES_72_C, PageTitle.VERSES_72_C],
  [LinkPath.VERSES_72_D, PageTitle.VERSES_72_D],
  [LinkPath.VERSES_72_E, PageTitle.VERSES_72_E],
  [LinkPath.VERSES_72_F, PageTitle.VERSES_72_F],
  [LinkPath.DAILY_MEDITATION, PageTitle.DAILY_MEDITATION],
  [LinkPath.DAILY_MEDITATION_DATE, PageTitle.DAILY_MEDITATION],
]);

export const subTitleByLinkPath = new Map<LinkPath, PageSubTitle>([
  [LinkPath.HOME, PageSubTitle.HOME],
  [LinkPath.ALL_VERSES, PageSubTitle.ALL_VERSES],
  [LinkPath.BY_WEEK, PageSubTitle.BY_WEEK],
  [LinkPath.GUEST_BOARD, PageSubTitle.GUEST_BOARD],
  [LinkPath.TEST_RANDOM_EACH, PageSubTitle.TEST_RANDOM_EACH],
  [LinkPath.TEST_ALL, PageSubTitle.TEST_ALL],
  [LinkPath.XEE_VERSES, PageSubTitle.XEE_VERSES],
  [LinkPath.VERSES_72, PageSubTitle.VERSES_72],
  [LinkPath.DAILY_MEDITATION, PageSubTitle.DAILY_MEDITATION],
  [LinkPath.DAILY_MEDITATION_DATE, PageSubTitle.DAILY_MEDITATION],
]);
