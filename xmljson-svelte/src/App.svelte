<script lang="ts">
  import { writable } from "svelte/store"
  import Editor from "./lib/Editor.svelte"
  import { jsonToXml, xmlToJson } from "../../xmljson-lib"

  const year = new Date().getFullYear()

  const xmlContent = writable("")
  const jsonContent = writable("")

  const convertContent = () => {
    xmlContent.update((xml) => {
      if (xml.trim()) {
        try {
          const json = xmlToJson(xml)
          jsonContent.set(JSON.stringify(JSON.parse(json), null, 2))
        } catch (error) {
          console.error("Conversion error:", error)
        }
      }
      return xml
    })

    jsonContent.update((json) => {
      if (json.trim()) {
        try {
          const parsedJson = JSON.parse(json)
          const xml = jsonToXml(JSON.stringify(parsedJson))
          xmlContent.set(xml)
        } catch (error) {
          console.error("Invalid JSON input:", error)
        }
      }
      return json
    })
  }
</script>

<div id="app" class="px-4 bg-gray-100 min-h-screen flex flex-col">
  <header class="bg-blue-600 text-white p-4 text-center">
    <h1>XML/JSON Converter</h1>
  </header>
  <main class="grow grid grid-cols-2 gap-4">
    <section class="flex flex-col">
      <h2 class="text-center">XML Editor</h2>
      <Editor bind:content={$xmlContent} type="xml" />
    </section>
    <section class="flex flex-col">
      <h2 class="text-center">JSON Editor</h2>
      <Editor bind:content={$jsonContent} type="json" />
    </section>
  </main>
  <button class="my-4 cursor-pointer bg-blue-600 text-white p-3 shadow-lg hover:bg-blue-700" on:click={convertContent}>
    &#8645;
  </button>
  <footer class="text-center py-4 bg-gray-200">
    <p>&copy; {year} XML/JSON Converter</p>
  </footer>
</div>
