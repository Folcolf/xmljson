type XmlObject = {
  "@attributes"?: Record<string, string>
  [key: string]: unknown
}

type XmlValue = string | number | boolean | XmlObject | Array<XmlValue>

function jsonToXml(json: string): string {
  let obj
  try {
    obj = JSON.parse(json)
  } catch {
    throw new Error("Invalid JSON input")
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
    let xml = ""

    if (typeof obj === "string" || typeof obj === "number" || typeof obj === "boolean") {
      xml += `<${nodeName}>${obj}</${nodeName}>`
    } else if (Array.isArray(obj)) {
      for (const item of obj) {
        xml += buildXml(item, nodeName)
      }
    } else if (typeof obj === "object" && obj !== null) {
      xml += `<${nodeName}`

      const { "@attributes": attributes, ...rest } = obj
      if (attributes) {
        for (const [attrName, attrValue] of Object.entries(attributes)) {
          xml += ` ${attrName}="${attrValue}"`
        }
      }

      xml += ">"

      for (const [childName, childValue] of Object.entries(rest)) {
        xml += buildXml(childValue as XmlValue, childName)
      }

      xml += `</${nodeName}>`
    }

    return xml
  }

  return buildXml(obj[rootName as keyof typeof obj], rootName)
}

export { jsonToXml }
