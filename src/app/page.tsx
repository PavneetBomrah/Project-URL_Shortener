import { Link2 } from "lucide-react";
import ShortenerForm from "@/components/ShortenerForm";

export default function page() {
  return (
    <div className="w-full flex flex-col items-center">
      <div className="flex flex-col items-center m-10 bg-neutral-500/10 border border-neutral-500/20 p-7 px-10 rounded-xl gap-10 w-2/3">
        <h1 className="text-3xl font-bold flex items-center">
          <Link2 size={50} color="orange" className=" -rotate-45" />
          &nbsp;Short Link
        </h1>
        <div className="flex flex-col w-full gap-2">
          <h1 className="text-3xl font-semibold">Shorten a long link </h1>
          <ShortenerForm />
        </div>
      </div>
      <p className="mx-6 text-center text-sm text-neutral-500">
        Create a short link and use Tracker to check its click count.
      </p>
    </div>
  );
}
