import { ReactNode } from "react"
import defaultBgImage from "@/assets/images/auth-screen-bg.png"

interface AuthWrapperProps {
  children?: ReactNode
  bgImage?: string
}

export default function AuthWrapper({ children, bgImage = defaultBgImage.src }: AuthWrapperProps) {
  return (
    <section
      className="auth-wrapper h-screen w-full flex items-center justify-center bg-cover bg-no-repeat bg-center"
    >
      {children}
    </section>
  )
}
