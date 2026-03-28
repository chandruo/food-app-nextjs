
import Link from "next/link";
import React from "react";
import Logo from "@/assets/logo.png";
import classes from "./mainheader.module.css";
import Image from "next/image";
import NavLink from "./NavLink";

export const MainHeader = () => {
  return (
    <div className={classes.header}>
      <div className={classes.logo}>
        <Link href="/">
          <Image src={Logo} alt="app logo" priority></Image>
        </Link>
      </div>
      <nav className={classes.nav}>
        <ul>
          <NavLink href={"/meals"}>browse meals</NavLink>
          <NavLink href={"/community"}>join community</NavLink>
        </ul>
      </nav>
    </div>
  );
};
