import { cn } from "@/lib/utils";

interface WrapperProps {
  children: React.ReactNode;
  className?: string;
  heading?: string;
}

export default function Wrapper({ children, heading, className }: WrapperProps) {
  return (
    <div>
      {
        Boolean(heading) &&
        <h3 className="wrapper-heading">{heading}</h3>
      }
      <div
        className={cn(
          "wrapper grid gap-6 sm:grid-cols-2 lg:grid-cols-3",
          "w-full mb-6",
          className
        )}
      >
        {children}
      </div>
    </div>
  );
}
