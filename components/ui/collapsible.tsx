"use client"

import * as React from "react"
import * as CollapsiblePrimitive from "@radix-ui/react-collapsible"
import { ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

function Collapsible({
  ...props
}: React.ComponentProps<typeof CollapsiblePrimitive.Root>) {
  return <CollapsiblePrimitive.Root data-slot="collapsible" {...props} />
}

function CollapsibleTrigger({
  ...props
}: React.ComponentProps<typeof CollapsiblePrimitive.CollapsibleTrigger>) {
  return (
    <CollapsiblePrimitive.CollapsibleTrigger
      data-slot="collapsible-trigger"
      {...props}
    />
  )
}

function CollapsibleContent({
  ...props
}: React.ComponentProps<typeof CollapsiblePrimitive.CollapsibleContent>) {
  return (
    <CollapsiblePrimitive.CollapsibleContent
      data-slot="collapsible-content"
      {...props}
    />
  )
}

/** Animated collapsible content using CSS grid-rows transition (.collapse-panel). */
function CollapsiblePanel({
  className,
  children,
  ...props
}: React.ComponentProps<typeof CollapsiblePrimitive.CollapsibleContent>) {
  return (
    <CollapsiblePrimitive.CollapsibleContent
      forceMount
      data-slot="collapsible-panel"
      className={cn("collapse-panel", className)}
      {...props}
    >
      <div>
        <div>{children}</div>
      </div>
    </CollapsiblePrimitive.CollapsibleContent>
  )
}

/** Chevron icon that rotates 90deg when parent trigger or ancestor has data-state="open". */
function CollapsibleChevron({
  className,
  open,
}: {
  className?: string
  open?: boolean
}) {
  return (
    <ChevronRight
      aria-hidden="true"
      className={cn(
        "size-3.5 shrink-0 text-muted-foreground transition-transform duration-200 ease-[var(--ease-out-quart)]",
        open !== undefined
          ? open && "rotate-90"
          : "group-data-[state=open]:rotate-90 [[data-state=open]>&]:rotate-90",
        className
      )}
    />
  )
}

export {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
  CollapsiblePanel,
  CollapsibleChevron,
}
