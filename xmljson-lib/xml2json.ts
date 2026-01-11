import { DOMParser } from "xmldom"

function processAttributes(element: Element): Record<string, string> {
  const attributes: Record<string, string> = {}
  for (const attribute of Array.from(element.attributes)) {
    attributes[attribute.nodeName] = attribute.nodeValue || ""
  }
  return attributes
}

function xmlToJson(xml: string): string {
  const parser = new DOMParser()
  const xmlDoc = parser.parseFromString(xml, "application/xml")

  function processChildNodes(node: Node): Record<string, unknown> {
    const obj: Record<string, unknown> = {}
    const childNodes = Array.from(node.childNodes).filter((child) => child.nodeType !== 3 || child.nodeValue?.trim())
    for (const childNode of childNodes) {
      const childObj = traverse(childNode)
      const nodeName = childNode.nodeName

      if (nodeName === "#text") {
        return ((obj["value"] = childObj as string), obj)
      }

      if (childObj !== null) {
        if (obj[nodeName] == null) {
          obj[nodeName] = childObj
        } else {
          if (!Array.isArray(obj[nodeName])) {
            obj[nodeName] = [obj[nodeName]]
          }
          ;(obj[nodeName] as Array<unknown>).push(childObj)
        }
      }
    }
    return obj
  }

  function traverse(node: Node): unknown {
    if (node.nodeType === 3) {
      // TEXT_NODE
      return node.nodeValue?.trim() || null
    }

    const obj: Record<string, unknown> = {}

    if (node.nodeType === 1) {
      // ELEMENT_NODE
      const element = node as Element
      if (element.attributes.length > 0) {
        Object.assign(obj, processAttributes(element))
      }
    }

    Object.assign(obj, processChildNodes(node))

    return obj
  }

  const jsonResult = traverse(xmlDoc.documentElement)
  return JSON.stringify({ [xmlDoc.documentElement.nodeName]: jsonResult }, null, 2)
}

export { xmlToJson }
