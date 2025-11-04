import { cn } from "@/lib/utils"
import defaultLogoImage from "@/assets/images/logo.svg";
import Image from "next/image"
import { Button } from "./ui/button";
import { ReactNode } from "react";
import googleIcon from '@/assets/images/google-icon.svg';

interface AuthCardProps {
  logo?: string
  heading?: string
  description?: string
  buttonText?: string
  className?: string
}

export default function AuthCard({
  logo,
  heading = "Admin Dashboard Login",
  description = "text",
  buttonText = "Sign in with Google",
  className }: AuthCardProps) {
  return <div className={cn("auth-card text-center py-[40px] max-w-[495px] w-full min-h-[330px] px-[25px] bg-white border border-solid border-[#ECF2EF] rounded-[20px]", className)}>
    <div className="img_wrap text-center mb-[36px] w-max mx-auto">
      <Image src={logo || defaultLogoImage} height={30} width={162} alt="Logo" />
    </div>
    <article className="content_wrap mb-[30px] px-2">
      <h1>{heading}</h1>
      <p>{description}</p>
    </article>
    <div className="button_wrap w-full max-w-full">
      <Button className="w-full max-w-full h-[52px] border border-solid border-[#ECF2EF]">
        <Image src={googleIcon} height={20} width={20} alt="google icon" />
        {buttonText}
      </Button>
    </div>
  </div>
}