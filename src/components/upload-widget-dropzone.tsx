import { useDropzone } from 'react-dropzone'

export function UploadWidgetDropzone() {
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    multiple: true,
    accept: {
      'image/jpeg': [],
      'image/png': [],
    },
    onDrop(acceptedFiles) {
      console.log(acceptedFiles)
    },
  })

  return (
    <div className="px-3 flex flex-col gap-3">
      <div
        data-active={isDragActive}
        className="data-[active=true]:bg-blue-500/10 data-[active=true]:border-blue-500 cursor-pointer text-neutral-400 bg-black/20 p-5 border border-neutral-700 rounded-lg border-dashed h-32 flex flex-col items-center justify-center gap-1 hover:border-neutral-500 transition-colors"
        {...getRootProps()}
      >
        <input type="file" {...getInputProps()} />
        <span className="text-xs">Drop your files here or</span>
        <span className="text-xs underline">click to open picker</span>
      </div>

      <span className="text-xs text-neutral-400">
        Only png and jpeg files are supported
      </span>
    </div>
  )
}
