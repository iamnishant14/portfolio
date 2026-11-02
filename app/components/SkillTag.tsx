"use client"

export default function SkillTag({ name }: { name: string }) {
  return (
    <span
      className="inline-flex items-center gap-1 px-2 py-1 bg-teal-100 dark:bg-teal-800 text-xs text-teal-700 dark:text-teal-200 rounded"
    >
      {name}
    </span>
  )
}