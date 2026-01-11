import type { FC } from "react"

type EditorProps = {
  type?: string
  value: string
  onChange: (value: string) => void
}

const Editor: FC<EditorProps> = ({ type = "text", value, onChange }) => {
  return (
    <div className="shadow-md bg-white h-full flex">
      <textarea
        className="p-4 grow resize-none w-full h-full"
        placeholder={`Enter ${type} here...`}
        rows={10}
        cols={30}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      ></textarea>
    </div>
  )
}

export default Editor
