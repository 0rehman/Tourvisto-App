import { cn } from "@/lib/utils";

interface TravelCardProps {
  className?: string
}

export default function TravelCard({ className }: TravelCardProps) {
  return <div className={cn("travel-card", className)}>

  </div>
}