// Helpers Pokémon purs, testés avec Jasmine dans spec/pokemon.spec.js.

const SPRITE_BASE =
  "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home"

export function spriteUrl(id) {
  return `${SPRITE_BASE}/${id}.png`
}

export function detailPath(id) {
  return `/detail/${id}`
}

// Les identifiants commencent à 1 : l'offset est le nombre de Pokémon déjà passés.
export function pokemonId(offset, index) {
  return offset + index + 1
}
