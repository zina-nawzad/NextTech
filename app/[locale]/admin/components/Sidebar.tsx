"use client";

import Image from "next/image";
import Link from "next/link";
import {
  LayoutDashboard,
  Package,
  Tags,
  BadgeCheck,
  ShoppingCart,
  Users,
  Star,
  FolderKanban,
  LogOut,
  ShieldAlert,
} from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { useState } from "react";
import toast from "react-hot-toast";

const Sidebar = () => {
  const pathname = usePathname();
  const [isLoading, setIsLoading] = useState(false);
  const { logout } = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    setIsLoading(true);
    try {
      await logout();
      router.push("/");
      toast.success("Successfully signed Out");
    } catch (error) {
      const errorMessage = (error as Error)?.message || "Something Went Wrong";
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const menuList = [
    {
      name: "Dashboard",
      link: "/admin",
      icon: <LayoutDashboard size={20} />,
    },
    {
      name: "Products",
      link: "/admin/products",
      icon: <Package size={20} />,
    },
    {
      name: "Categories",
      link: "/admin/categories",
      icon: <Tags size={20} />,
    },
    {
      name: "Brands",
      link: "/admin/brands",
      icon: <BadgeCheck size={20} />,
    },
    {
      name: "Orders",
      link: "/admin/orders",
      icon: <ShoppingCart size={20} />,
    },
    {
      name: "Customers",
      link: "/admin/customers",
      icon: <Users size={20} />,
    },
    {
      name: "Reviews",
      link: "/admin/reviews",
      icon: <Star size={20} />,
    },
    {
      name: "Collections",
      link: "/admin/collections",
      icon: <FolderKanban size={20} />,
    },
    {
      name: "Admins",
      link: "/admin/admins",
      icon: <ShieldAlert size={20} />,
    },
  ];

  return (
    <section className="flex flex-col gap-3 items-start justify-between bg-white border-r px-5 py-3 h-screen overflow-hidden md:w-60">
      <div className="flex justify-center items-center py-4">
        <Image src={"/logo.png"} alt="" width={150} height={150} />
      </div>
      <div className="flex-1 flex flex-col gap-2 w-full">
        {menuList.map((item) => (
          <Link
            key={item.name}
            href={item.link}
            className={`flex items-center gap-3 px-3 py-2 rounded-lg transition ${pathname === item.link ? "bg-gray-800 text-white" : ""}`}
          >
            {item.icon}
            <span>{item.name}</span>
          </Link>
        ))}
      </div>
      <button
        className="flex items-center gap-3 bg-gray-200 w-full rounded-md p-2 cursor-pointer"
        onClick={handleLogout}
      >
        <LogOut size={16} />
        Logout
      </button>
    </section>
  );
};

export default Sidebar;
