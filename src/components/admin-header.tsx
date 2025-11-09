import { Plus } from "lucide-react";
import { Button } from "./ui/button";

interface AdminHeaderProps {
  heading?: string;
  helpingText?: string;
  buttonText?: string;
  buttonIcon?: React.ReactNode;
  buttonRoute: string;
  disableButton?: boolean;
}

export default function AdminHeader({ heading, helpingText, buttonText, buttonIcon = <Plus />, buttonRoute, disableButton = false }: AdminHeaderProps) {
  return <header className="admin-header my-[40px] w-full">
    <div className="header-wrapper flex justify-between w-full">
      <div className="text_wrap">
        <h1 className="header-heading">
          {heading || "Heading"}
        </h1>
        <p className="helping-text">
          {helpingText || "Helping Text"}
        </p>
      </div>
      <div className="button_wrap">
        <Button asChild className={`!min-w-[233px] w-full rounded-[8px] h-[44px] ${disableButton && "disable-button"}`}>
          <a href={buttonRoute || "/create-trips"}>{buttonIcon}{buttonText}</a>
        </Button>
      </div>
    </div>
  </header>
}