import { cn } from "@/lib/utils";
import Image, { StaticImageData } from "next/image";
import tripCardImage from "@/assets/images/trip-card-image.png";
import locationIcon from "@/assets/images/location-icon.svg";
import { tagColors } from "@/constant";

interface TripCardProps {
  className?: string;
  title?: string;
  cardImage?: StaticImageData;
  location?: string;
  tags?: string[];
};

const TripCardTag = ({ tagTitle }: { tagTitle: string }) => {
  if (!tagTitle || !tagTitle.length) return;

  let selectedClasses;
  const selectColor = () => {
    tagColors.forEach((item) => {
      if (item.tagTitle.toLowerCase() === tagTitle.toLowerCase()) {
        selectedClasses = { backgroundColor: `${item.bgColor}`, color: `${item.textColor}` };
      };
    });
  };

  selectColor();

  return <span style={selectedClasses} className={`py-2 px-5 block rounded-[40px] overflow-hidden`}>{tagTitle}</span>
};

export default function TripCard({
  className,
  title = "Thornridge Cir. Shiloh",
  cardImage = tripCardImage,
  location = "St George’s Ln Singapore",
  tags = ["Mountains", "City"],
}: TripCardProps) {
  return <div className={cn('trip-card bg-white rounded-[20px] overflow-hidden shadow-[0px 2px 30px rgba(0, 0, 0, 0.05)]', className)}>
    <div className="img_wrap">
      <Image
        src={cardImage}
        height={180}
        width={256}
        className="w-full h-[180px] object-cover"
        alt="Reload Page"
      />
    </div>
    <div className="content_wrap pt-[16px] px-[18px] pb-5">
      <h3 className="title">{title}</h3>
      <div className="location-wrap flex items-center gap-[6px] mb-5">
        <div className="img_wrap">
          <Image
            src={locationIcon}
            height={16}
            width={16}
            className="size-4"
            alt="Reload Page"
          />
        </div>
        <span className="address">{location}</span>
      </div>
      <div className="tags-wrapper flex items-center flex-wrap gap-[6px]">
        {
          tags?.map((tag) => (<TripCardTag key={tag} tagTitle={tag} />))
        }
      </div>
    </div>
  </div>
};