import type { BadgePopupProps } from "@/components/Badge"
import { timeAgo } from "@/components/misc"

export function TimePreview({ row }: BadgePopupProps) {
  return (
    <ul>
      {row.draftTimes.map((t, i) => (
        <li key={i}>
          v{i + 1}: {timeAgo(t)}
        </li>
      ))}
    </ul>
  )
}
