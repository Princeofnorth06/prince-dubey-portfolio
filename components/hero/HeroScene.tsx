"use client";

import Image from "next/image";
import { site } from "@/content/site";
import { usePointerTilt } from "@/hooks/usePointerTilt";

export function HeroScene() {
  const stageRef = usePointerTilt<HTMLDivElement>(0.9);

  return (
    <div ref={stageRef} className="space-stage">
      <div className="space-world">
        <figure className="space-layer layer-desk">
          <Image
            src={site.desk.src}
            alt=""
            width={site.desk.width}
            height={site.desk.height}
            priority
            unoptimized
            sizes="(max-width: 960px) 80vw, 520px"
          />
        </figure>

        <figure className="space-layer layer-yotrip">
          <div className="device-phone">
            <Image
              src="/projects/yotrip/home.jpg"
              alt=""
              width={1020}
              height={2208}
              sizes="160px"
            />
          </div>
        </figure>

        <figure className="space-layer layer-niti">
          <Image
            src="/projects/classniti/icon-dark.png"
            alt=""
            width={1024}
            height={1024}
            sizes="72px"
            unoptimized
          />
        </figure>
      </div>
    </div>
  );
}
