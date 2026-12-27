import { Link2 } from "lucide-react";
import Link from "next/link";
import React from "react";

const Header = () => {
  return (
    <div className="w-full bg-neutral-500/10 flex justify-between items-center p-5 px-10 ">
      <div className="flex gap-2 text-xl">
        <Link2 className="text-amber-400 -rotate-45" size={30} />
        Short Link
      </div>
      <div className="flex items-center gap-7">
        {[
          { name: "Short Link", link: "/" },
          { name: "Tracker", link: "/track" },
        ].map((e) => (
          <Link
            href={e.link}
            className="hover:bg-neutral-500/10 p-3 px-5"
            key={e.name}
          >
            {e.name}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Header;
