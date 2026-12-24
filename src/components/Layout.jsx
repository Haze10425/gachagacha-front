import { Outlet } from "react-router-dom";
import { cx } from "@/lib/cx.js";
import { WRAP } from "@/lib/ui.js";
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";

export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className={cx(WRAP, "flex-1 pt-7 pb-5")}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
