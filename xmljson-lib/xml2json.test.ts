import { describe, expect, it } from "bun:test"
import { xmlToJson } from "./xml2json"

describe("xmlToJson", () => {
  it("should convert XML to JSON", () => {
    const xml = "<root><key>value</key></root>"
    const json = xmlToJson(xml)
    expect(json).toBe(JSON.stringify({ root: { key: { "#text": "value" } } }, null, 2))
  })

  it("should handle attributes", () => {
    const xml = '<root id="1"><key>value</key></root>'
    const json = xmlToJson(xml)
    expect(json).toBe(JSON.stringify({ root: { "@attributes": { id: "1" }, key: { "#text": "value" } } }, null, 2))
  })

  it("should handle empty elements", () => {
    const xml = "<root><empty/></root>"
    const json = xmlToJson(xml)
    expect(json).toBe(JSON.stringify({ root: { empty: {} } }, null, 2))
  })
})
