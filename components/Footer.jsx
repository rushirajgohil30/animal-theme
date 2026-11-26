import Link from "next/link";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-bg">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-5 py-10 sm:px-8 md:flex-row">
        <Logo />
        <ul className="flex gap-6 text-sm text-muted">
          <li><Link href="/#home" className="hover:text-accent-hover">Home</Link></li>
          <li><Link href="/#about" className="hover:text-accent-hover">About</Link></li>
          <li><Link href="/#gallery" className="hover:text-accent-hover">Gallery</Link></li>
          <li><Link href="/#contact" className="hover:text-accent-hover">Contact</Link></li>
        </ul>
        <p className="text-sm text-muted">&copy; {new Date().getFullYear()} WildPaws. All rights reserved.</p>
      </div>
    </footer>
  );
}
