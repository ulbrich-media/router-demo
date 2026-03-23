import { AlertTriangleIcon, SearchXIcon } from 'lucide-react'

export function PageSpinner() {
  return (
    <div className="flex justify-center items-center min-h-[40vh]">
      <span className="loading loading-spinner loading-lg" />
    </div>
  )
}

export function NotFoundContent() {
  return (
    <div className="flex flex-col items-center gap-4 py-8 text-center">
      <SearchXIcon className="size-16 text-base-content opacity-25" />
      <div>
        <h2 className="text-2xl font-bold">Not Found</h2>
        <p className="text-base-content/60 mt-1">
          The page or resource you're looking for doesn't exist.
        </p>
      </div>
    </div>
  )
}

export function ErrorContent({ error }: { error?: unknown }) {
  const message =
    error instanceof Error ? error.message : 'An unexpected error occurred.'

  return (
    <div className="flex flex-col items-center gap-4 py-8 text-center">
      <AlertTriangleIcon className="size-16 text-error opacity-50" />
      <div>
        <h2 className="text-2xl font-bold">Something went wrong</h2>
        <p className="text-base-content/60 mt-1">{message}</p>
      </div>
    </div>
  )
}
