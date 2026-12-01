import { detailPath, pokemonId, spriteUrl } from "../src/utils/pokemon.js"

describe("pokemon", () => {
  it("construit le sprite et la route de détail", () => {
    expect(spriteUrl(25)).toContain("/home/25.png")
    expect(detailPath(25)).toBe("/detail/25")
  })

  it("numérote les Pokémon selon la page", () => {
    expect(pokemonId(0, 0)).toBe(1)
    expect(pokemonId(40, 4)).toBe(45)
  })
})
