import { cn } from "@/lib/utils"
import { User } from "lucide-react"
import Link from "next/link"

type UserIconProps = {
  className?: string
}
const UserIcon = ({className} : UserIconProps) => {
  return (
    <Link href={'/login'}>
      <div className={cn("flex items-center gap-1 hover:text-lightColor hoverEffect cursor-pointer",className)}>
        <User className="w-5 h-5"/>
        <span className="hidden md:inline"></span>
      </div>
    </Link>
  )
}

export default UserIcon
