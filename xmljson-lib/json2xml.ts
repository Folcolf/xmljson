type XmlValue = string | number | boolean | Record<string, unknown> | Array<XmlValue>

function jsonToXml(json: string): string {
  let obj
  try {
    obj = JSON.parse(json)
  } catch (e) {
    throw new Error("Invalid JSON input: " + e)
  }

  const rootKeys = Object.keys(obj)
  if (rootKeys.length !== 1) {
    throw new Error("Root object must have exactly one key")
  }

  const rootName = rootKeys[0]

  if (!rootName) {
    throw new Error("Root name is undefined")
  }

  function buildXml(obj: XmlValue, nodeName: string): string {
    if (typeof obj === "string" || typeof obj === "number" || typeof obj === "boolean") {
      return `<${nodeName}>${obj}</${nodeName}>`
    }

    if (Array.isArray(obj)) {
      return obj.map((item) => buildXml(item, nodeName)).join("")
    }

    if (typeof obj === "object" && obj !== null) {
      const attributes: string[] = []
      let valueContent = ""
      const childElements: string[] = []

      for (const [key, value] of Object.entries(obj)) {
        if (key === "value") {
          valueContent = value as string
        } else if (typeof value === "string" || typeof value === "number" || typeof value === "boolean") {
          attributes.push(`${key}="${value}"`)
        } else {
          childElements.push(buildXml(value as XmlValue, key))
        }
      }

      const attributesString = attributes.length > 0 ? ` ${attributes.join(" ")}` : ""
      const childrenString = childElements.join("")

      if (valueContent || childrenString) {
        return `<${nodeName}${attributesString}>${valueContent}${childrenString}</${nodeName}>`
      }

      return `<${nodeName}${attributesString} />`
    }

    return ""
  }

  return buildXml(obj[rootName as keyof typeof obj], rootName)
}

export { jsonToXml }
