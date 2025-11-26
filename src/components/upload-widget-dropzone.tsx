import { motion } from 'motion/react'
import { useDropzone } from 'react-dropzone'
import { useUploads } from '../store/uploads'
import CircularProgressBar from './ui/circular-progress-bar'

export function UploadWidgetDropzone() {
  const addUploads = useUploads(store => store.addUploads)

  const isThereAnyPendingUpload = false
  const uploadGlobalPercentage = 66

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    multiple: true,
    accept: {
      'image/jpeg': [],
      'image/png': [],
    },
    onDrop(acceptedFiles) {
      addUploads(acceptedFiles)
    },
  })

  return (
    <motion.div
      className="px-3 flex flex-col gap-3"
      initial="closed"
      animate="open"
      variants={{
        open: {
          opacity: 1,
          transition: {
            duration: 0.4,
          },
        },
        closed: {
          opacity: 0,
          transition: {
            duration: 0.4,
          },
        },
      }}
    >
      <div
        data-active={isDragActive}
        className="data-[active=true]:bg-blue-500/10 data-[active=true]:border-blue-500 cursor-pointer text-neutral-400 bg-black/20 p-5 border border-neutral-700 rounded-lg border-dashed h-32 flex flex-col items-center justify-center gap-1 hover:border-neutral-500 transition-colors"
        {...getRootProps()}
      >
        <input type="file" {...getInputProps()} />
        {isThereAnyPendingUpload ? (
          <div className="flex flex-col gap-2.5 items-center">
            <CircularProgressBar
              progress={uploadGlobalPercentage}
              size={56}
              strokeWidth={4}
            />
            <span className="text-sm">Uploading 2 files</span>
          </div>
        ) : (
          <>
            <span className="text-xs">Drop your files here or</span>
            <span className="text-xs underline">click to open picker</span>
          </>
        )}
      </div>

      <span className="text-xxs text-neutral-400">
        Only png and jpeg files are supported
      </span>
    </motion.div>
  )
}
