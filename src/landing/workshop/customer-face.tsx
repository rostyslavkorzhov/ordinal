import { Avatar, AvatarFallback } from "@/components/ui/avatar"

import type { Talk } from "./data"

/** The face of a customer. Companies and schools have a square one. */
export const CustomerFace = ({
  talk: { customer, color, company },
  ...props
}: { talk: Talk } & Omit<React.ComponentProps<typeof Avatar>, "color">) => (
  <Avatar color={color} shape={company ? "square" : "circle"} {...props}>
    <AvatarFallback>
      {customer
        .split(" ")
        .map((word) => word[0])
        .join("")}
    </AvatarFallback>
  </Avatar>
)
