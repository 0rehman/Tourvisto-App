import Image from "next/image";
import avatarImg from "@/assets/images/avatar.png";
import logoutIcon from "@/assets/images/logout.png";

export default function ProfileMenu() {
  return <div className="profile-menu-wrapper mb-[46px] flex items-center justify-start gap-2 w-[220px] mx-auto">
    <div className="profile-info flex items-center gap-2">
      <div className="img_wrap">
        <Image
          src={avatarImg}
          alt="avatar"
          height={40}
          width={40}
          className="size-[40px] overflow-hidden rounded-full"
        />
      </div>
      <div className="text_wrap w-[112px] truncate">
        <h3 className="user-name">John Doe</h3>
        <span className="user-email">john.doe@example.com</span>
      </div>
    </div>
    <div className="button_wrap">
      <div className="button_wrap">
        <button className="logout-button">
          <Image
            height={24}
            width={24}
            src={logoutIcon}
            alt="logout"
          />
        </button>
      </div>
    </div>
  </div>;
}