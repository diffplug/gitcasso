import type { BadgePopupProps } from "@/components/Badge"

export function LinkPreview({ row }: BadgePopupProps) {
  const links = row.latestDraft.stats.links
  if (links.length === 0) {
    return <p>No links</p>
  }
  return (
    <ul className="space-y-1">
      {links.map((link, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: order is stable for display
        <li key={i} className="min-w-0">
          <p className="truncate font-medium">{link.text}</p>
          <p className="truncate opacity-75">{link.url}</p>
        </li>
      ))}
    </ul>
  )
}
