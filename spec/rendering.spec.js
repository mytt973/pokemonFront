// Tests de rendu : les composants réels sont montés dans un DOM jsdom.
import React from "react"
import { cleanup, render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { MemoryRouter } from "react-router-dom"
import { createServer } from "vite"

describe("rendu des composants", () => {
  let server
  let App
  let PokeCard
  let Pagination

  beforeAll(async () => {
    server = await createServer({
      server: { middlewareMode: true },
      appType: "custom",
      logLevel: "silent",
    })

    ;({ default: App } = await server.ssrLoadModule("/src/App.jsx"))
    ;({ default: PokeCard } = await server.ssrLoadModule(
      "/src/components/pokecard/PokeCard.jsx"
    ))
    ;({ default: Pagination } = await server.ssrLoadModule(
      "/src/components/pagination/Pagination.jsx"
    ))

    // L'accueil appelle PokeAPI au montage : on évite un vrai appel réseau.
    const ApiPoke = (await server.ssrLoadModule("/src/service/ApiPoke.js")).default
    spyOn(ApiPoke, "get").and.returnValue(new Promise(() => {}))
  })

  afterAll(async () => {
    await server?.close()
  })

  afterEach(() => {
    cleanup()
  })

  function renderAt(path, element) {
    return render(
      React.createElement(MemoryRouter, { initialEntries: [path] }, element)
    )
  }

  it("affiche la page d'accueil", () => {
    renderAt("/home", React.createElement(App))

    expect(screen.getByText("Liste des pokemons")).toBeTruthy()
    expect(screen.getByText("Page : 0")).toBeTruthy()
  })

  it("affiche la page de chat", () => {
    renderAt("/chat", React.createElement(App))

    expect(screen.getByRole("heading", { name: "Chat IA" })).toBeTruthy()
  })

  it("affiche une carte Pokémon", () => {
    renderAt(
      "/home",
      React.createElement(PokeCard, { id: 25, name: "Pikachu" })
    )

    expect(screen.getByText("Pikachu")).toBeTruthy()
    expect(screen.getByRole("img").getAttribute("src")).toContain("/home/25.png")
  })

  it("prévient la pagination quand on clique sur une page", async () => {
    const user = userEvent.setup()
    const effect = jasmine.createSpy("effect")

    render(React.createElement(Pagination, { page: 0, effect }))
    await user.click(screen.getByRole("button", { name: "2" }))

    expect(effect).toHaveBeenCalledWith("2")
  })
})
