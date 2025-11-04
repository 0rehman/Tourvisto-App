"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import Image from "next/image";
import logo from "@/assets/images/header-logo.svg";
import { Routes, sidebarItems } from "@/constant";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ProfileMenu from "./profile-menu";

export function AppSidebar() {
  const pathName = usePathname();

  return (
    <Sidebar>
      <SidebarHeader className="px-[30px] pt-[36px]">
        <Link href={Routes.BASE} className="pb-[39px] pl-[4px] border-b border-solid border-[#ECF2EF]">
          <Image
            src={logo}
            alt="Logo"
            height={40}
            width={120}
            className="w-[144px]"
          />
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {
                sidebarItems.map((item, index) => (
                  <SidebarMenuItem key={index}>
                    <SidebarMenuButton
                      className="gap-[14px]"
                      asChild
                      isActive={pathName === item.url}
                    >
                      <Link href={item.url}>
                        <item.icon />
                        <span className="sidebar-menu-item">{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))
              }
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <ProfileMenu />
      </SidebarFooter>
    </Sidebar>
  );
}
