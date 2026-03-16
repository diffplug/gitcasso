import type { BadgePopupProps } from "@/components/Badge"

export function CodePreview({ row }: BadgePopupProps) {
  const { codeBlocks } = row.latestDraft.stats
  return (
    <ul className="space-y-1">
      {codeBlocks.map((block, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: code blocks have no stable id
        <li key={i} className="truncate font-mono">
          <span className="font-sans font-semibold">
            {block.language ?? "code"}:{" "}
          </span>
          {block.code.split("\n")[0]}
        </li>
      ))}
    </ul>
  )
}
