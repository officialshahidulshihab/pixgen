import Image from "next/image";
import Logo from "@/asset/logo.png"
import Link from "next/link";
import { Button } from "@heroui/react";
import NavLink from "./NavLink";
const Navbar = () => {
  return (
    <div className="border-b px-2">
      <nav className=" flex justify-between items-center  py-3 max-w-7xl mx-auto w-full">
        <div className="flex gap-2 items-center">
          <Image
            src={Logo}
            alt="logo"
            loading="eager"
            width={30}
            height={30}
            className="object-cover h-auto w-auto"
          />
          <h3 className="font-black text-lg">Pixgen.</h3>
        </div>

        <ul className="flex items-center gap-5 text-sm">
          <li>
            <NavLink href={"/"}>Home</NavLink>
          </li>
          <li>
            <NavLink  href={"/all-photos"}>All Photos</NavLink>
          </li>
          <li>
            <NavLink  href={"/pricing"}>Pricing</NavLink>
          </li>
          <li>
            <NavLink  href={"/profile"}>Profile</NavLink>
          </li>
        </ul>

        <div className="flex gap-4">
          <ul className="flex items-center gap-2  text-sm">
            <li>
              <Link href={"/signup"}><Button variant="primary">SignUp</Button></Link>
            </li>
            <li>
              <Link href={"/signin"}><Button variant="tertiary">SignIn</Button></Link>
            </li>
          </ul>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
