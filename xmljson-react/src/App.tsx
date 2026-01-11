import { useState } from "react"
import { jsonToXml, xmlToJson } from "../../xmljson-lib"
import Editor from "./components/Editor"

const App = () => {
  const [xmlContent, setXmlContent] = useState("")
  const [jsonContent, setJsonContent] = useState("")

  const convertContent = () => {
    try {
      if (xmlContent.trim()) {
        const json = xmlToJson(xmlContent)
        setJsonContent(JSON.stringify(JSON.parse(json), null, 2))
      } else if (jsonContent.trim()) {
        const parsedJson = JSON.parse(jsonContent)
        const xml = jsonToXml(JSON.stringify(parsedJson))
        setXmlContent(xml)
      } else {
        console.warn("Both XML and JSON content are empty.")
      }
    } catch (error) {
      console.error("Conversion error:", error)
    }
  }

  return (
    <div id="app" className="px-4 bg-gray-100 min-h-screen flex flex-col">
      <header className="bg-blue-600 text-white p-4 text-center">
        <h1>XML/JSON Converter</h1>
      </header>
      <main className="grow grid grid-cols-2 gap-4">
        <section className="flex flex-col">
          <h2 className="text-center">XML Editor</h2>
          <Editor type="xml" value={xmlContent} onChange={setXmlContent} />
        </section>
        <section className="flex flex-col">
          <h2 className="text-center">JSON Editor</h2>
          <Editor type="json" value={jsonContent} onChange={setJsonContent} />
        </section>
      </main>
      <button
        className="my-4 cursor-pointer bg-blue-600 text-white p-3 shadow-lg hover:bg-blue-700"
        title="Convert"
        onClick={convertContent}
      >
        &#8645;
      </button>
      <footer className="text-center py-4 bg-gray-200">
        <p>&copy; {new Date().getFullYear()} XML/JSON Converter</p>
      </footer>
    </div>
  )
}

export default App
