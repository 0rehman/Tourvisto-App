import { cn } from "@/lib/utils";
import { url } from "inspector";

interface DestinationCardProps {
  className?: string
}

export default function DestinationCard({ className }: DestinationCardProps) {
  return <div className={cn("destination-card", className)} style={{ backgroundImage: url("") }}>
    this is destination card
  </div>
}