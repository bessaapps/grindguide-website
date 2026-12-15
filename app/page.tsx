import { Button } from "panelui-web";
import Link from "next/link";
import DownloadButtons from "@/components/DownloadButtons";

export default function Home() {
  return (
    <main>
      <div className={"min-h-screen grid grid-cols-1 grid-rows-4"}>
        <div className={"flex justify-end gap-2 sm:gap-4 m-4 sm:m-8"}>
          <Link href={"/privacy"}>
            <Button variant={"secondary"} size={"sm"}>
              Privacy
            </Button>
          </Link>
          <Link href={"/eula"}>
            <Button variant={"secondary"} size={"sm"}>
              Terms
            </Button>
          </Link>
          <Link href={"mailto:topher@bessaapps.com"}>
            <Button variant={"secondary"} size={"sm"}>
              Support
            </Button>
          </Link>
          <Link href={"mailto:topher@bessaapps.com"}>
            <Button size={"sm"}>Get Listed</Button>
          </Link>
        </div>
        <div
          className={
            "bg-[#f0debb] flex flex-col justify-end row-span-3 rounded-2xl m-4 sm:m-8 p-4 sm:p-8"
          }
          style={
            {
              // background:
              //   "radial-gradient(at 18% 20%, #E8AE68 0px, transparent 50%), radial-gradient(at 80% 16%, #E8AE68 0px, transparent 50%), radial-gradient(at 74% 82%, #E3A587 0px, transparent 50%), radial-gradient(at 22% 78%, #DB5A42 0px, transparent 50%), var(--primary)",
            }
          }
        >
          <div>
            <div className={"max-w-7xl flex flex-col gap-4 mx-auto"}>
              <p className={"text-3xl sm:text-8xl max-w-[800]"}>
                GrindGuide Coffee Directory
              </p>
              <p className={"text-xl max-w-[500]"}>
                Finally a mobile guide that lists only the best coffee shops and
                roasters in your area.
              </p>
              <DownloadButtons />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
