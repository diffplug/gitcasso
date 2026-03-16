import type { BadgePopupProps } from "@/components/Badge"

export function ImagePreview({ row }: BadgePopupProps) {
  const images = row.latestDraft.stats.images
  return (
    <ul className="space-y-1">
      {images.map((img) => (
        <li key={img.url} className="truncate">
          {img.alt ? img.alt : img.url}
        </li>
      ))}
    </ul>
  )
}
