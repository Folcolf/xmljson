<script setup lang="ts">
import { ref } from "vue"
import { jsonToXml, xmlToJson } from "../../xmljson-lib"
import Editor from "./components/Editor.vue"

const year = new Date().getFullYear()

const xmlContent = ref("")
const jsonContent = ref("")

const convertContent = () => {
  try {
    if (xmlContent.value.trim()) {
      // Convert XML to JSON
      const json = xmlToJson(xmlContent.value)
      jsonContent.value = JSON.stringify(JSON.parse(json), null, 2) // Ensure pretty formatting
    } else if (jsonContent.value.trim()) {
      // Convert JSON to XML
      let parsedJson
      try {
        parsedJson = JSON.parse(jsonContent.value) // Ensure it's a valid JSON string
      } catch (e: Error | unknown) {
        throw new Error("Invalid JSON input: " + (e instanceof Error ? e.message : e))
      }
      const xml = jsonToXml(JSON.stringify(parsedJson)) // Pass as string
      xmlContent.value = xml
    } else {
      console.warn("Both XML and JSON content are empty.")
    }
  } catch (error) {
    console.error("Conversion error:", error)
  }
}
</script>

<template>
  <div id="app" class="px-4 bg-gray-100 min-h-screen flex flex-col">
    <header class="bg-blue-600 text-white p-4 text-center">
      <h1>XML/JSON Converter</h1>
    </header>
    <main class="grow grid grid-cols-2 gap-4">
      <section class="flex flex-col">
        <h2 class="text-center">XML Editor</h2>
        <Editor class="grow" :type="'xml'" v-model="xmlContent" />
      </section>
      <section class="flex flex-col">
        <h2 class="text-center">JSON Editor</h2>
        <Editor class="grow" :type="'json'" v-model="jsonContent" />
      </section>
    </main>
    <button
      class="my-4 cursor-pointer bg-blue-600 text-white p-3 shadow-lg hover:bg-blue-700"
      title="Convert"
      @click="convertContent"
    >
      &#8645;
    </button>
    <footer class="text-center py-4 bg-gray-200">
      <p>&copy; {{ year }} XML/JSON Converter</p>
    </footer>
  </div>
</template>
