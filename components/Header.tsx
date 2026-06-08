import Image from "next/image";
import Link from "next/link";

const Header = () => {
  const menuList = [
    {
      name: "Home",
      link: "/",
    },
    {
      name: "About",
      link: "/about",
    },
    {
      name: "Contact",
      link: "/contact",
    },
  ];
  return (
    <nav className="py-3 px-14 border-b border-gray-200 flex items-center justify-between">
      <Image src="/logo.png" width={200} height={200} alt="Logo" />
      <div className="flex gap-4 items-center">
        {menuList.map((item) => {
          return (
            <Link href={item.link} key={item.name}>
              <button>{item.name}</button>
            </Link>
          );
        })}
      </div>
      <Link href={"/login"}>
        <button className="bg-blue-600 px-5 py-1.5 rounded-full text-white">
          Login
        </button>
      </Link>
    </nav>
  );
};

export default Header;
