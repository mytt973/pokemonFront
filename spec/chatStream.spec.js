import { parseSseFrame, parseSources } from "../src/utils/chatStream.js"

describe("parseSseFrame", () => {
  it("retire le préfixe data: sans toucher au contenu", () => {
    expect(parseSseFrame("data:Le type de Pikachu")).toBe("Le type de Pikachu")
  })

  it("conserve l'espace qui fait partie du token envoyé par Spring", () => {
    expect(parseSseFrame("data: Électrik")).toBe(" Électrik")
  })

  it("conserve les espaces entre les tokens (régression du bug d'affichage)", () => {
    const frames = ["data: Le", "data: type", "data: de Pikachu"]
    expect(frames.map(parseSseFrame).join("")).toBe(" Le type de Pikachu")
  })

  it("rassemble plusieurs lignes data: en conservant les sauts de ligne", () => {
    const frame = ["data: premiere ligne", "data: deuxième ligne"].join("\n")
    expect(parseSseFrame(frame)).toBe(" premiere ligne\n deuxième ligne")
  })

  it("ignore les lignes qui ne sont pas des données", () => {
    const frame = ["event: message", "data: bonjour", "id: 1"].join("\n")
    expect(parseSseFrame(frame)).toBe(" bonjour")
  })

  it("renvoie une chaîne vide pour une trame vide ou sans donnée", () => {
    expect(parseSseFrame("")).toBe("")
    expect(parseSseFrame("\n\n")).toBe("")
    expect(parseSseFrame("event: message")).toBe("")
  })
})

describe("parseSources", () => {
  it("renvoie une liste vide quand l'en-tête est absent ou vide", () => {
    expect(parseSources(null)).toEqual([])
    expect(parseSources("")).toEqual([])
  })

  it("décode les noms séparés par des virgules", () => {
    expect(parseSources("Pikachu,Raichu,Lippoutou")).toEqual([
      "Pikachu",
      "Raichu",
      "Lippoutou",
    ])
  })

  it("décode le percent-encoding des accents et les '+' en espaces", () => {
    expect(parseSources("%C3%89voli,Voltali,Pika+chu")).toEqual([
      "Évoli",
      "Voltali",
      "Pika chu",
    ])
  })

  it("ignore les entrées vides", () => {
    expect(parseSources("Pikachu,,Raichu,")).toEqual(["Pikachu", "Raichu"])
  })
})
