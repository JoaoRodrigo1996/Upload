import { UploadCloudIcon } from 'lucide-react'

export function UploadWidgetTitle() {
  const isThereAnyPendingUpload = true
  const uploadGlobalPercentage = 66

  return (
    <div className="flex items-center gap-1.5 text-sm font-medium">
      <UploadCloudIcon className="size-4 text-neutral-400" strokeWidth={1.5} />
      {isThereAnyPendingUpload ? (
        <span className="flex items-baseline gap-1">
          Uploading
          <span className="text-xs text-neutral-400 tabular-nums">
            {uploadGlobalPercentage}%
          </span>
        </span>
      ) : (
        <h2>Upload files</h2>
      )}
    </div>
  )
}
