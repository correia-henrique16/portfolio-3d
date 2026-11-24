export const SECTION_HEIGHTS = {
  like: 100,     // 100vh (1 ecrã)
  floating: 160,
  typing: 140,
}

const totalVh = SECTION_HEIGHTS.like + SECTION_HEIGHTS.floating + SECTION_HEIGHTS.typing

export const TOTAL_PAGES = totalVh / 100
export const LIKE_END = SECTION_HEIGHTS.like / totalVh
export const TYPING_START = (SECTION_HEIGHTS.like + SECTION_HEIGHTS.floating) / totalVh