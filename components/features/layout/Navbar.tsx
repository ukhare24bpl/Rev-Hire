import Link from "next/link";
import { Briefcase } from "lucide-react";
import NavbarActions from "./NavbarActions";
export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl flex items-center justify-between h-16 px-4 lg:px-8">
        
        {/* LEFT SECTION */}
        <div className="flex items-center gap-8">
          
          {/* LOGO */}
          <Link
            href="/"
            className="flex items-center gap-2 transition-opacity hover:opacity-80"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-muted-foreground">
              <Briefcase className="h-5 w-5" />
            </div>
            <span className="text-xl font-semibold tracking-tight">
              Rev-Hire
            </span>
          </Link>

          {/* NAV LINKS */}
          <nav className="flex items-center gap-6">
            <Link
              className="text-sm font-medium transition-colors hover:text-primary"
              href="/"
            >
              Browse Jobs
            </Link>
            <Link
              className="text-sm font-medium transition-colors hover:text-primary"
              href="/post-job"
            >
              Post A Job
            </Link>
          </nav>
        </div>

        {/* RIGHT SECTION */}
        <NavbarActions />
      </div>
    </header>
  );
}