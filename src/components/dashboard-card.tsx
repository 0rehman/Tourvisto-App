import { ArrowDown, ArrowUp } from "lucide-react";
import { Card, CardContent, CardHeader } from "./ui/card";
import { DashboardCardChart } from "./dashboard-card-chart";

interface DashboardCardProps {
  heading?: string;
  stat?: string;
  change?: string;
  negative?: boolean;
};

export default function DashboardCard({
  heading = "Total Users",
  stat = "12,450",
  change = "12%",
  negative = false
}: DashboardCardProps) {
  return <Card className="dashboard-card relative p-6 gap-y-6 rounded-[20px] lg:flex-grow-1 w-full min-h-[176px]">
    <CardHeader className="p-0 gap-0">
      <h3 className="dashboard-card-heading">
        {heading}
      </h3>
    </CardHeader>
    <CardContent className="flex items-start justify-between gap-4 p-0">
      <div className="card-data w-[152px] flex-shrink-0">
        <h4 className="card-data-text">{stat}</h4>
        <div className="flex items-center gap-2">
          <div className="flex gap-1 items-center">
            <span className="card-data-icon">

              {
                negative ? <ArrowDown className="text-[12px] size-[20px] text-[#EA5455]" /> : <ArrowUp className="text-[12px] size-[20px] text-[#12B76A]" />
              }
            </span>
            <span className={`card-data-change ${!negative ? "positive" : "negative"}`}>{change}</span>
          </div>
          <span className="text-[#7F7E83] text-[14px] leading-[20px] font-[500]">vs last month</span>
        </div>
      </div>
      <div className="chart-wrapper w-[50%] absolute right-[-9px] bottom-[20px]">
        <DashboardCardChart />
      </div>
    </CardContent>
  </Card>;
}