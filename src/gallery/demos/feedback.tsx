import * as React from "react"
import { Alert02Icon, CheckmarkCircle02Icon, InboxIcon, InformationCircleIcon } from "@hugeicons/core-free-icons"

import { Alert, AlertAction, AlertDescription, AlertIcon, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { Icon } from "@/components/ui/icon"
import { Skeleton, SkeletonReveal, TextSkeleton } from "@/components/ui/skeleton"
import { Spinner } from "@/components/ui/spinner"

/** Kinds. What is wrong first, then what to do about it. */
export function Alert_Kinds() {
  return (
    <div className="grid max-w-lg gap-3">
      <Alert variant="info">
        <AlertIcon>
          <Icon icon={InformationCircleIcon} />
        </AlertIcon>
        <AlertTitle>Prices change on 1 October</AlertTitle>
        <AlertDescription>Orders booked before then keep the old ones.</AlertDescription>
      </Alert>
      <Alert variant="warning">
        <AlertIcon>
          <Icon icon={Alert02Icon} />
        </AlertIcon>
        <AlertTitle>Three chains left</AlertTitle>
        <AlertAction>
          <Button variant="outline" size="xs">
            Order
          </Button>
        </AlertAction>
      </Alert>
      <Alert variant="destructive">
        <AlertIcon>
          <Icon icon={Alert02Icon} />
        </AlertIcon>
        <AlertTitle>The invoice was not sent</AlertTitle>
        <AlertDescription>The address is missing.</AlertDescription>
      </Alert>
      <Alert variant="success">
        <AlertIcon>
          <Icon icon={CheckmarkCircle02Icon} />
        </AlertIcon>
        <AlertTitle>All 24 points checked</AlertTitle>
      </Alert>
    </div>
  )
}

/** Nothing yet. Say what belongs here and offer the first step. */
export function Empty_FirstUse() {
  return (
    <Empty variant="dashed" className="max-w-lg">
      <EmptyHeader>
        <EmptyMedia>
          <Icon icon={InboxIcon} />
        </EmptyMedia>
        <EmptyTitle>No orders today</EmptyTitle>
        <EmptyDescription>New bookings from the website appear here.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button size="sm">Add an order</Button>
      </EmptyContent>
    </Empty>
  )
}

/** Loading. The outline of what is coming, then the real thing fades in over it. */
export function Skeleton_Reveal() {
  const [loading, setLoading] = React.useState(true)
  return (
    <div className="flex max-w-sm flex-col items-start gap-4">
      <SkeletonReveal
        loading={loading}
        className="w-full"
        skeleton={
          <div className="flex items-center gap-3">
            <Skeleton className="size-9 rounded-full" />
            <div className="flex flex-col gap-1.5">
              <TextSkeleton width="9em" />
              <TextSkeleton width="6em" />
            </div>
          </div>
        }
      >
        <div className="flex items-center gap-3 text-sm">
          <span className="flex size-9 items-center justify-center rounded-full bg-muted text-muted-foreground">
            HC
          </span>
          <div>
            <div className="font-medium">Halden Couriers</div>
            <div className="text-muted-foreground">8 bikes</div>
          </div>
        </div>
      </SkeletonReveal>
      <Button variant="outline" size="sm" onClick={() => setLoading((on) => !on)}>
        {loading ? "Finish loading" : "Load again"}
      </Button>
    </div>
  )
}

/** Short waits. Anything longer than a second deserves a skeleton or a progress bar. */
export function Spinner_Sizes() {
  return (
    <div className="flex items-center gap-4 text-muted-foreground">
      <Spinner size="sm" />
      <Spinner />
      <Spinner size="lg" />
    </div>
  )
}
