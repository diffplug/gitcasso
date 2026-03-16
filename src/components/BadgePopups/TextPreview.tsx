import type { BadgePopupProps } from "@/components/Badge"

export function TextPreview({ row }: BadgePopupProps) {
  return (
    <p className="max-h-32 overflow-y-auto whitespace-pre-wrap break-words">
      {row.latestDraft.content}
    </p>
  )
}
