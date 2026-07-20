"use client";

import * as React from "react";
import {
  AudioWaveform,
  Award,
  Command,
  GalleryVerticalEnd,
  UserStar,
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { NavMain } from "./nav-main";
import { NavUser } from "./nav-user";
import { Package } from "lucide-react";

const data = {
  user: {
    name: "email name",
    email: "login email",
    avatar: "/avatars/shadcn.jpg",
  },
  teams: [
    {
      name: "Acme Inc",
      logo: GalleryVerticalEnd,
      plan: "Enterprise",
    },
    {
      name: "Acme Corp.",
      logo: AudioWaveform,
      plan: "Startup",
    },
    {
      name: "Evil Corp.",
      logo: Command,
      plan: "Free",
    },
  ],
  navMain: [
    {
      title: "categories",
      url: "#",
      icon: Package,
      isActive: true,
      items: [
        {
          title: "categoriesList",
          url: "/admin/categories",
        },
        {
          title: "createCategory",
          url: "/admin/categories/new",
        },
      ],
    },
    {
      title: "subcategories",
      url: "#",
      icon: Package,
      isActive: true,
      items: [
        {
          title: "subcategoriesList",
          url: "/admin/sub-categories",
        },
        {
          title: "createSubcategory",
          url: "/admin/sub-categories/new",
        },
      ],
    },
    {
      title: "brands",
      url: "#",
      icon: Award,
      isActive: true,
      items: [
        {
          title: "brandsList",
          url: "/admin/brands",
        },
        {
          title: "createBrand",
          url: "/admin/brands/new",
        },
      ],
    },
    {
      title: "products",
      url: "#",
      icon: Award,
      isActive: true,
      items: [
        {
          title: "createMobileTablet",
          url: "/admin/product/mobile-tablet/new",
        },
      ],
    },
    {
      title: "admins",
      url: "#",
      icon: UserStar,
      isActive: true,
      items: [
        {
          title: "adminsList",
          url: "/admin/admins",
        },
        {
          title: "createAdmin",
          url: "/admin/admins/new",
        },
      ],
    },
    // {
    //   title: "Models",
    //   url: "#",
    //   icon: Bot,
    //   items: [
    //     {
    //       title: "Genesis",
    //       url: "#",
    //     },
    //     {
    //       title: "Explorer",
    //       url: "#",
    //     },
    //     {
    //       title: "Quantum",
    //       url: "#",
    //     },
    //   ],
    // },
    // {
    //   title: "Documentation",
    //   url: "#",
    //   icon: BookOpen,
    //   items: [
    //     {
    //       title: "Introduction",
    //       url: "#",
    //     },
    //     {
    //       title: "Get Started",
    //       url: "#",
    //     },
    //     {
    //       title: "Tutorials",
    //       url: "#",
    //     },
    //     {
    //       title: "Changelog",
    //       url: "#",
    //     },
    //   ],
    // },
    // {
    //   title: "Settings",
    //   url: "#",
    //   icon: Settings2,
    //   items: [
    //     {
    //       title: "General",
    //       url: "#",
    //     },
    //     {
    //       title: "Team",
    //       url: "#",
    //     },
    //     {
    //       title: "Billing",
    //       url: "#",
    //     },
    //     {
    //       title: "Limits",
    //       url: "#",
    //     },
    //   ],
    // },
  ],
  // projects: [
  //   {
  //     name: "Design Engineering",
  //     url: "#",
  //     icon: Frame,
  //   },
  //   {
  //     name: "Sales & Marketing",
  //     url: "#",
  //     icon: PieChart,
  //   },
  //   {
  //     name: "Travel",
  //     url: "#",
  //     icon: Map,
  //   },
  // ],
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader className="bg-white">
        <h1 className="font-semibold text-lg text-primary transition-all duration-200 overflow-hidden whitespace-nowrap group-data-[collapsible=icon]:w-0 group-data-[collapsible=icon]:opacity-0">
          NextTech
        </h1>
        <SidebarTrigger />
      </SidebarHeader>
      <SidebarContent className="bg-white">
        <NavMain items={data.navMain} />
        {/* <NavProjects projects={data.projects} /> */}
      </SidebarContent>
      <SidebarFooter className="bg-white">
        <NavUser user={data.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
