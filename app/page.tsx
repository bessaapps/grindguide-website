import { Button } from "panelui-web/button";
import Image from "next/image";
import Hero from "@/assets/images/hero.jpg";

export default function Home() {
  return (
    <main className={"text-white"}>
      <div className={"relative h-screen px-4"}>
        <Image
          src={Hero}
          alt={"GrindGuide"}
          className={"object-cover"}
          fetchPriority={"high"}
          priority
          fill
        />
        <div
          className={
            "h-screen max-w-7xl absolute top-0 right-0 left-0 flex flex-col justify-between px-4 py-16 mx-auto"
          }
        >
          <div className={"flex flex-col gap-4"}>
            <h1
              className={
                "text-4xl sm:text-5xl font-bold leading-[1.1] max-w-[600]"
              }
            >
              GrindGuide
            </h1>
            <p className={"text-xl max-w-[500] mb-8"}>
              Finally a mobile guide that lists only the best coffee shops and
              roasters in your area.
            </p>
            <a
              href={
                "https://play.google.com/store/apps/details?id=com.bessaapps.grindguide"
              }
              target={"_blank"}
            >
              <Button variant={"secondary"} size={"lg"}>
                Android
              </Button>
            </a>
          </div>
          <div className={"flex flex-col gap-4"}>
            <div
              className={
                "flex flex-col items-center gap-6 text-center sm:items-start sm:text-left"
              }
            >
              <p className={"max-w-md text-lg leading-8"}>
                Check out the{" "}
                <a href={"/privacy"} className={"font-bold"}>
                  Privacy Policy
                </a>
                . For support, email{" "}
                <a href={"mailto:topher@bessaapps.com"} className={"font-bold"}>
                  topher@bessaapps.com
                </a>
                .
              </p>
              <a href={"mailto:topher@bessaapps.com"}>
                <Button variant={"secondary"}>Get Listed</Button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
