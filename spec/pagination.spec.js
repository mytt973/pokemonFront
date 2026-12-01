import { isExtremePage, nextOffset, paginationLabels } from "../src/utils/pagination.js"

describe("pagination", () => {
  it("affiche les pages autour de l'offset courant", () => {
    expect(paginationLabels(0)).toEqual(["←", "0", "1", "2", "3", "50", "→"])
    expect(paginationLabels(40)).toEqual(["←", "0", "3", "4", "5", "50", "→"])
  })

  it("désactive les flèches aux extrémités", () => {
    expect(isExtremePage(0, 0)).toBeTrue()
    expect(isExtremePage(6, 1000)).toBeTrue()
    expect(isExtremePage(0, 20)).toBeFalse()
    expect(isExtremePage(6, 980)).toBeFalse()
  })

  it("calcule l'offset de la page cliquée", () => {
    expect(nextOffset(40, "→")).toBe(60)
    expect(nextOffset(40, "←")).toBe(20)
    expect(nextOffset(40, "50")).toBe(1000)
    expect(nextOffset(40, "...")).toBe(40)
  })
})
