import Link from "next/link";
import Image from "next/image";
import { site } from "@/config/site";

export function Brand() {
  return (
    <Link aria-label="ZephyrPlace home" className="brand" href="/">
      <span className="brand-logo-window">
        <Image
          alt=""
          className="brand-mark"
          height={217}
          sizes="36px"
          src="/images/zephyrplace-brand-logo-transparent.png"
          width={668}
        />
      </span>
      <span className="brand-wordmark">{site.name}</span>
    </Link>
  );
}
