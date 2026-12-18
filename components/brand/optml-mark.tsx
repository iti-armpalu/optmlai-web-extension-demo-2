import { cn } from "@/lib/utils"

/**
 * Optml "Squircle O" mark. Inherits colour from `currentColor`,
 * so place it inside a tile that sets the text colour (e.g. bg-primary text-primary-foreground).
 */
export function OptmlMark({ className, ...props }: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="14 14 36 36"
      fill="currentColor"
      aria-hidden="true"
      className={cn("size-4 shrink-0", className)}
      {...props}
    >
      <path
        fillRule="evenodd"
        d="M29 14H35A15 15 0 0 1 50 29V35A15 15 0 0 1 35 50H29A15 15 0 0 1 14 35V29A15 15 0 0 1 29 14ZM29.5 23.5H34.5A6 6 0 0 1 40.5 29.5V34.5A6 6 0 0 1 34.5 40.5H29.5A6 6 0 0 1 23.5 34.5V29.5A6 6 0 0 1 29.5 23.5Z"
      />
    </svg>
  )
}
