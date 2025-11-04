import Image from "next/image";
import Link from "next/link";
import logo from "@/assets/images/logo.svg";
import logoutIcon from "@/assets/images/logout.png";
import avatarImg from "@/assets/images/avatar.png";

export default function Header() {
  return (<header>
    <div className="container">
      <div className="header-wrapper py-[35px] flex items-center justify-between w-full">
        <Link href={"/home"}>
          <div className="img_wrap">
            <Image
              height={30}
              width={144}
              src={logo}
              alt="logo"
            />
          </div>
        </Link>
        <div className="right-col flex items-center gap-[24px]">
          <div className="header-profile-wrapper flex items-center gap-[24px]">
            <span className="text-white text-[16px]">Admin Panel</ span>
            <div className="img_wrap size-[40px]">
              <Image
                className="h-full w-full object-cover"
                height={40}
                width={40}
                src={avatarImg}
                alt="avatar.png"
              />
            </div>
          </div>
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
      </div>
    </div>
  </header>
  );
}