'use client'
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

const NavLink = ({ href, children }) => {
    const path=usePathname();
    
  return (
   
      <Link className={path===href ?"border-b-2 border-purple-500":""} href={href}>{children}</Link>
  
  );
};

export default NavLink;
