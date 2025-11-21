import { UploadCloudIcon } from 'lucide-react'

export function UploadWidgetTitle() {
  return (
    <div className="flex items-center gap-1.5 text-sm font-medium">
      <UploadCloudIcon className="size-4 text-neutral-400" strokeWidth={1.5} />
      <h2>Upload files</h2>
    </div>
  )
}
