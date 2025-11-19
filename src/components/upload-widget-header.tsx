import * as Collapsible from '@radix-ui/react-collapsible'
import { Minimize2 } from 'lucide-react'
import { Button } from './ui/button'

export function UploadWidgetHeader() {
  return (
    <div className="w-full px-4 py-2 bg-white/5 border-neutral-800 border-b flex items-center justify-between">
      <h2 className="text-sm font-medium">Upload files</h2>
      <Collapsible.Trigger asChild>
        <Button size="icon" className="-mr-2">
          <Minimize2 strokeWidth={1.5} className="size-4" />
        </Button>
      </Collapsible.Trigger>
    </div>
  )
}
