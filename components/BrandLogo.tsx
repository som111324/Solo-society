import Image from "next/image";

export default function BrandLogo() {
  return (
    <span className="brand-lockup">
      <Image className="brand-emblem" src="/images/solo-mark.png" width={207} height={258} alt="" />
      <Image className="brand-wordmark" src="/images/solo-wordmark.png" width={272} height={104} alt="The Solo Society" />
    </span>
  );
}
