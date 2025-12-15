import { Heart } from "lucide-react"
import Link from "next/link"

type FavoriteButtonProps = {
  className?: string
}

const FavoriteButton = ({className}: FavoriteButtonProps) => {
  return (
    <div className={className}  >
      <Link href={'/cart'}>
        <Heart className="w-5 h-5 hover:text-lightColor hoverEffect" />
      </Link>
    </div>
  )
}

export default FavoriteButton