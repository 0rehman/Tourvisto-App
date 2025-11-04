import { cn } from "@/lib/utils";
import Image from "next/image";

interface TableImageCellProps {
  className?: string;
  image?: string | any;
  text?: string;
};

export default function TableImageCell({ className, image, text }: TableImageCellProps) {
  return <div className={cn("table-image-cell flex items-center gap-3", className)}>
    <div className="flex-shrink-0">
      <Image
        src={image}
        height={40}
        width={40}
        className="size-[40px] rounded-full object-cover"
        alt={`${text}'s avatar`}
      />
    </div>
    <span className="font-medium">{text}</span>
  </div>;
};