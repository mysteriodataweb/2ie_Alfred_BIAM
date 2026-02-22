import React from "react";
import LayoutChrome from "@/components/layout-chrome";

export default function TopLayout({ children }: { children: React.ReactNode }) {
  return <LayoutChrome>{children}</LayoutChrome>;
}
