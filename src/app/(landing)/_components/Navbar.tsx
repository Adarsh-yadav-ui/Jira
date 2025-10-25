"use client";

import Image from "next/image";
import React from "react";
import Link from "next/link";
import { Button } from "../../../components/ui/button";

import { Authenticated, Unauthenticated, useQuery } from "convex/react";
import { SignInButton, SignUpButton, UserButton } from "@clerk/nextjs";
import UserStored from "../../../components/UserStored";
import { ModeToggle } from "../../../components/mode-toggle";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ScrollArea } from "../../../components/ui/scroll-area";
import { api } from "../../../../convex/_generated/api";
import { Menu } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/features", label: "Features" },
  { href: "/pricing", label: "Pricing" },
  { href: "/contact", label: "Contact" },
  { href: "/dashboard", label: "Dashboard" },
];

export const Navbar = () => {
  const user = useQuery(api.users.current);
  return (
    <header className="sticky top-5 z-50 bg-white/80 backdrop-blur-sm border-b border-gray-200 dark:bg-gray-900/80 dark:border-gray-800 border rounded-4xl min-w-[calc(100%-2rem)] mx-4 shadow-xl overflow-hidden">
      <nav className="h-16 flex items-center justify-between max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center space-x-2 flex-shrink-0">
          <Image
            src="/logo_dark_text.svg"
            alt="Logo"
            height={32}
            width={32}
            className="h-8 w-auto block dark:hidden"
          />
          <Image
            src="/logo_white_text.svg"
            alt="Logo"
            height={32}
            width={32}
            className="h-8 w-auto dark:block hidden"
          />
        </Link>

        <div className="hidden lg:flex mx-auto mr-3 space-x-5">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="dark:text-gray-300 dark:hover:text-blue-400 text-sm font-medium text-gray-600 hover:text-blue-600 relative cursor-pointer transition-all ease-in-out before:transition-[width] before:ease-in-out before:duration-400 before:absolute before:bg-gray-400 before:origin-center before:h-[1px] before:w-0 hover:before:w-[50%] before:bottom-0 before:left-[50%] after:transition-[width] after:ease-in-out after:duration-700 after:absolute after:bg-gray-400 after:origin-center after:h-[1px] after:w-0 hover:after:w-[50%] after:bottom-0 after:right-[50%]"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center space-x-3">
          <div className="flex items-center">
            <Authenticated>
              <UserStored />
              <div className="lg:flex hidden">
                <UserButton />
              </div>
            </Authenticated>
            <Unauthenticated>
              <Button asChild className="mx-2 lg:flex hidden">
                <SignInButton mode="modal" />
              </Button>
              <Button asChild className="lg:flex hidden">
                <SignUpButton mode="modal" />
              </Button>
            </Unauthenticated>

            <Unauthenticated>
              <div className="flex lg:hidden">
                <Dialog>
                  <DialogTrigger asChild>
                    <Button className="mx-2">Login</Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Choose sign up method</DialogTitle>
                      <DialogDescription>
                        <Button asChild className="mx-2 my-3">
                          <SignInButton mode="modal" />
                        </Button>
                        <Button asChild>
                          <SignUpButton mode="modal" />
                        </Button>
                      </DialogDescription>
                    </DialogHeader>
                  </DialogContent>
                </Dialog>
              </div>
            </Unauthenticated>

            <ModeToggle className="ml-2" />
          </div>
          <div className="flex lg:hidden mx-auto not-lg:mr-3">
            <Sheet>
              <SheetTrigger>
                <Menu size={20} />
              </SheetTrigger>
              <SheetContent>
                <SheetHeader>
                  <SheetTitle>Navigation Menu</SheetTitle>
                  <SheetDescription>
                    Hi {user?.firstName},
                    <br />
                    Here you can navigate to different sections of the site.
                  </SheetDescription>
                </SheetHeader>
                <ScrollArea className="flex flex-col overflow-y-auto h-full pb-2">
                  {navItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="w-full text-left p-4 hover:bg-black hover:text-white flex items-center text-base font-medium"
                    >
                      {item.label}
                    </Link>
                  ))}
                  <Authenticated>
                    <div className="flex flex-row flex-wrap bg-black/20 p-3">
                      <UserButton />
                      <p className="font-medium ml-2">{user?.firstName}</p>

                      <p className="text-muted-foreground text-xs mx-auto mr-2 mt-1">
                        {user?.email}
                      </p>
                    </div>
                  </Authenticated>
                  <Unauthenticated>
                    <Button asChild className="mx-2">
                      <SignInButton mode="modal" />
                    </Button>
                    <Button asChild>
                      <SignUpButton mode="modal" />
                    </Button>
                  </Unauthenticated>
                </ScrollArea>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </nav>
    </header>
  );
};
