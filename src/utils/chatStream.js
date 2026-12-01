// Utilitaires purs (sans React ni CSS) pour le flux SSE du chat.
// Ils sont importés par Chat.jsx et testés avec Jasmine dans spec/.

// Un événement SSE peut contenir plusieurs lignes "data:" : on les recolle avec un saut de ligne.
// Attention : Spring n'ajoute pas d'espace séparateur après "data:", donc le premier espace
// d'une ligne fait partie du texte du modèle et ne doit pas être supprimé.
export function parseSseFrame(frame) {
  return frame
    .split("\n")
    .filter((line) => line.startsWith("data:"))
    .map((line) => line.slice(5))
    .join("\n")
}

// Le backend encode les noms de fiches avec URLEncoder.encode (Java) :
// les espaces deviennent des "+" et les accents du percent-encoding.
export function parseSources(header) {
  if (!header) return []
  return header
    .split(",")
    .filter(Boolean)
    .map((name) => decodeURIComponent(name.replace(/\+/g, " ")))
}
