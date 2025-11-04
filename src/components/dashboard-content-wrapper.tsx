import { cn } from "@/lib/utils";
import { Card, CardHeader } from "./ui/card";
import React from "react";

interface DashboardContentWrapperProps {
  children: React.ReactNode;
  className?: string;
  heading?: string;
}

export default function DashboardContentWrapper({ children, className, heading, }: DashboardContentWrapperProps) {
  return <Card className={cn("dashboard-content-wrapper rounded-[20px] shadow-[0px 2px 6px rgba(13, 10, 44, 0.08)] bg-white gap-0", className)}>
    {Boolean(heading) && <CardHeader className="px-[32px]">
      <h3>{heading}</h3>
    </CardHeader>}
    <div className="min-h-[260px]">
      {children}
    </div>
  </Card>
}