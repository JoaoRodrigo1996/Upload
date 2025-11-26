import * as Progress from '@radix-ui/react-progress'
import { Copy, Download, ImageUp, RefreshCcw, X } from 'lucide-react'
import { motion } from 'motion/react'
import type { Upload } from '../store/uploads'
import { formatBytes } from '../utils/format-bytes'
import { Button } from './ui/button'

interface UploadWidgetUploadItemProps {
  upload: Upload
}

export function UploadWidgetUploadItem({
  upload,
}: UploadWidgetUploadItemProps) {
  return (
    <motion.div
      className="p-3 rounded-lg flex flex-col gap-3 shadow-content bg-white/5 relative overflow-hidden [&+div]:mt-2"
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
      <div className="flex flex-col gap-1">
        <span className="text-xs font-medium flex items-center gap-1">
          <ImageUp className="size-3 text-neutral-300" strokeWidth={1.5} />
          <span>{upload.name}</span>
        </span>

        <span className="text-xxs text-neutral-400 flex items-center gap-1.5">
          <span className="line-through">{formatBytes(upload.file.size)}</span>
          <div className="size-1 rounded-full bg-neutral-700" />
          <span className="">
            300KB <span className="text-green-400">-94%</span>
          </span>
          <div className="size-1 rounded-full bg-neutral-700" />
          <span className="">45%</span>
        </span>
      </div>

      <Progress.Root className="bg-neutral-700 rounded-full h-1 overflow-hidden">
        <Progress.Indicator
          className="bg-blue-500 h-1 rounded-full"
          style={{ width: '43%' }}
        />
      </Progress.Root>

      <div className="absolute top-2.5 right-2.5 flex items-center gap-1">
        <Button type="button" size="icon-sm">
          <Download className="size-4" strokeWidth={1.5} />
          <span className="sr-only">Download compressed image</span>
        </Button>
        <Button type="button" size="icon-sm">
          <Copy className="size-4" strokeWidth={1.5} />
          <span className="sr-only">Copy remote URL</span>
        </Button>
        <Button type="button" size="icon-sm">
          <RefreshCcw className="size-4" strokeWidth={1.5} />
          <span className="sr-only">Retry upload</span>
        </Button>
        <Button type="button" size="icon-sm">
          <X className="size-4" strokeWidth={1.5} />
          <span className="sr-only">Cancel upload</span>
        </Button>
      </div>
    </motion.div>
  )
}
