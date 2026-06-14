import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t border-black/[0.06] py-8">
      <div className="container-main flex flex-col items-center justify-between gap-4 sm:flex-row">
        <Logo />
        <p className="text-secondary text-gray-500">
          &copy; {new Date().getFullYear()} Yieldmaxxer
        </p>
      </div>
    </footer>
  );
}
