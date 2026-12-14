"use client";

import { Button, Tooltip } from "panelui-web";
import { PiAndroidLogoBold, PiAppleLogoBold } from "react-icons/pi";
import Link from "next/link";

export default function DownloadButtons() {
  return (
    <div className={"flex items-center gap-4"}>
      <Tooltip.Provider>
        <Tooltip>
          <Tooltip.Trigger
            render={
              <Button variant={"secondary"} size={"icon-lg"} shape={"pill"}>
                <PiAppleLogoBold />
              </Button>
            }
          />
          <Tooltip.Content>Coming Soon!</Tooltip.Content>
        </Tooltip>
      </Tooltip.Provider>
      <Link
        href={
          "https://play.google.com/store/apps/details?id=com.bessaapps.grindguide"
        }
        target={"_blank"}
      >
        <Button variant={"secondary"} size={"icon-lg"} shape={"pill"}>
          <PiAndroidLogoBold />
        </Button>
      </Link>
      <p className={"text-sm"}>FREE Download!</p>
    </div>
  );
}
