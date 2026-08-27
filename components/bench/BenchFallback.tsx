import Image from "next/image";

export function BenchFallback() {
  return (
    <div className="fallback-phones" aria-hidden="true">
      <div className="fallback-phone">
        <Image
          src="/projects/billbook/screen-01.png"
          alt=""
          width={1242}
          height={2208}
          priority
          sizes="180px"
        />
      </div>
      <div className="fallback-mark">
        <Image
          src="/projects/classniti/icon-dark.png"
          alt=""
          width={1024}
          height={1024}
          sizes="72px"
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
