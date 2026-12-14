import Image from "next/image";

const footerLinks = ["About", "Privacy", "Terms", "Contact"];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <a className="footer-brand" href="#top" aria-label="The Solo Society, back to top">
          <Image src="/images/solo-logo.png" width={488} height={258} alt="" />
        </a>
        <nav aria-label="Footer navigation">
          {footerLinks.map((label) => <a key={label} href="#">{label}</a>)}
        </nav>
      </div>
    </footer>
  );
}
