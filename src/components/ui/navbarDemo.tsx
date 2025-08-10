"use client";
import React, { useState } from "react";
import { HoveredLink, Menu, MenuItem, ProductItem } from "../ui/navbar-menu";
import { cn } from "@/lib/utils";

export function NavbarDemo() {
  return (
    <div className="relative w-full flex items-center justify-center">
      <Navbar className="top-2">

      </Navbar>
    </div>
  );
}

function Navbar({ className }: { className?: string }) {
  const [active, setActive] = useState<string | null>(null);
  return (
    <div
      className={cn("fixed top-10 inset-x-0 max-w-2xl mx-auto z-50", className)}
    >
      <Menu setActive={setActive}>
        
        <MenuItem setActive={setActive} active={active} item="Home">
        </MenuItem>
        <MenuItem setActive={setActive} active={active} item="Blogs">
         
        </MenuItem>
        <MenuItem setActive={setActive} active={active} item="Services">
         <div className="  text-sm grid grid-cols-2 gap-10 p-4">
            <ProductItem
              title="Ai -powered Trip planner"
              href="/aitrip"
              src="https://assets.aceternity.com/demos/algochurn.webp"
              description="Plan your trip with us."
            />
            <ProductItem
              title="Blogs"
              href="/blogs"
              src="https://assets.aceternity.com/demos/tailwindmasterkit.webp"
              description="Production ready Tailwind css components for your next project"
            />
           


          </div>
          
        </MenuItem>
        <MenuItem setActive={setActive} active={active} item="user">
          <div className="flex flex-col space-y-4 text-sm">
            <HoveredLink href="/login">Login</HoveredLink>
            <HoveredLink href="/register">Register</HoveredLink>
  
          </div>
        </MenuItem>
      </Menu>
    </div>
  );
}
