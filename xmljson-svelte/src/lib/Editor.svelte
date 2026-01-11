<script lang="ts">
  import { writable } from "svelte/store"
  import { onMount } from "svelte"

  export let type: string = "text"
  export let content: string

  const localContent = writable(content)

  // Update localContent whenever content prop changes
  $: localContent.set(content)

  onMount(() => localContent.subscribe((value) => (content = value)))
</script>

<div class="shadow-md bg-white h-full flex">
  <textarea
    bind:value={$localContent}
    class="p-4 grow resize-none w-full h-full"
    placeholder={`Enter ${type} here...`}
    rows="10"
    cols="30"
  ></textarea>
</div>
