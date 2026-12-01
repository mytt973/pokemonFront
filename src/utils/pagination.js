// Logique pure de la pagination, testée avec Jasmine dans spec/pagination.spec.js.

export const PAGE_SIZE = 20
export const MAX_PAGE_INDEX = 50

const PAGINATION_LINKS = 7

export function pageIndex(offset) {
  return offset / PAGE_SIZE
}

// Libellés affichés dans la barre de pagination pour un offset donné.
export function paginationLabels(offset) {
  const index = pageIndex(offset)
  return [
    "←",
    "0",
    String(index + 1),
    String(index + 2),
    String(index + 3),
    String(MAX_PAGE_INDEX),
    "→",
  ]
}

// Les flèches sont désactivées aux deux extrémités de la liste.
export function isExtremePage(index, offset) {
  return (
    (index === 0 && offset === 0) ||
    (index === PAGINATION_LINKS - 1 && offset === PAGE_SIZE * MAX_PAGE_INDEX)
  )
}

// Calcule le nouvel offset à partir du libellé cliqué ("←", "→", "50", "...").
export function nextOffset(offset, label) {
  if (label === "→") return offset + PAGE_SIZE
  if (label === "←") return offset - PAGE_SIZE

  const page = Number(label)
  return Number.isNaN(page) ? offset : page * PAGE_SIZE
}
