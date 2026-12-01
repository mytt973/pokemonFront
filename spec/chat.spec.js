// Test d'intégration du formulaire du Chat : saisie, clic et affichage de la réponse.
import React from "react"
import { cleanup, render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { createServer } from "vite"

describe("Chat - formulaire", () => {
  let server
  let Chat
  const realFetch = globalThis.fetch

  beforeAll(async () => {
    server = await createServer({
      server: { middlewareMode: true },
      appType: "custom",
      logLevel: "silent",
    })

    ;({ default: Chat } = await server.ssrLoadModule("/src/pages/Chat.jsx"))
  })

  afterAll(async () => {
    await server?.close()
  })

  beforeEach(() => {
    globalThis.fetch = jasmine.createSpy("fetch").and.resolveTo({
      ok: true,
      headers: { get: (name) => (name === "X-Sources" ? "Pikachu" : null) },
      body: null,
      text: async () => "Pikachu est de type Électrik.",
    })
  })

  afterEach(() => {
    cleanup()
    globalThis.fetch = realFetch
  })

  it("désactive l'envoi tant que la question est vide", () => {
    render(React.createElement(Chat))

    expect(screen.getByRole("button", { name: "Envoyer" }).disabled).toBeTrue()
  })

  it("envoie la question et affiche la réponse avec sa source", async () => {
    const user = userEvent.setup()
    render(React.createElement(Chat))

    await user.type(
      screen.getByLabelText("Question"),
      "Quel est le type de Pikachu ?"
    )
    await user.click(screen.getByRole("button", { name: "Envoyer" }))

    expect(await screen.findByText("Pikachu est de type Électrik.")).toBeTruthy()
    expect(screen.getByText("Pikachu", { selector: ".source-badge" })).toBeTruthy()
    expect(screen.getByText("Quel est le type de Pikachu ?")).toBeTruthy()
    expect(globalThis.fetch).toHaveBeenCalled()
  })
})
