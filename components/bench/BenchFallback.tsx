import Image from "next/image";

export function BenchFallback() {
  return (
    <div className="fallback-phones" aria-hidden="true">
      <div className="fallback-mockup">
        <Image
          src="/projects/billbook/official-landing.jpg"
          alt=""
          width={1200}
          height={630}
          priority
          sizes="(max-width: 768px) 70vw, 420px"
        />
      </div>
      <div className="fallback-mark">
        <Image
          src="/projects/classniti/icon-dark.png"
          alt=""
          width={1024}
          height={1024}
          sizes="72px"
          unoptimized
        />
      </div>
      <div className="fallback-phone">
        <Image
          src="/projects/yotrip/home.jpg"
          alt=""
          width={1020}
          height={2208}
          sizes="180px"
        />
      </div>
    </div>
  );
}
