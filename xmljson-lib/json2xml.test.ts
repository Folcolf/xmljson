import { describe, expect, it } from "bun:test"
import { jsonToXml } from "./json2xml"

describe("jsonToXml", () => {
  it("should convert JSON to XML", () => {
    const json = JSON.stringify({ root: { key: "value" } })
    const xml = jsonToXml(json)
    expect(xml).toBe('<root key="value" />')
  })

  it("should handle nested objects", () => {
    const json = JSON.stringify({ root: { child: { value: "content" } } })
    const xml = jsonToXml(json)
    expect(xml).toBe("<root><child>content</child></root>")
  })

  it("should throw an error for invalid JSON", () => {
    expect(() => jsonToXml("invalid-json")).toThrow("Invalid JSON input")
  })

  it("should throw an error for multiple root keys", () => {
    const json = JSON.stringify({ root1: {}, root2: {} })
    expect(() => jsonToXml(json)).toThrow("Root object must have exactly one key")
  })
})
