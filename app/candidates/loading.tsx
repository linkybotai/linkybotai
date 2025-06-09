import { Loader2 } from "lucide-react"

export default function CandidatesLoading() {
  return (
    <div className="flex h-full flex-1 items-center justify-center p-6 lg:p-8">
      <div className="flex flex-col items-center gap-2">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="text-sm text-muted-foreground">Loading candidates...</p>
      </div>
    </div>
  )
}
