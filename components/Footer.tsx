import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Product */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wide">
              Product
            </h4>
            <ul className="mt-4 space-y-2 text-sm text-(--text-muted)">
              <li>
                <Link href="/features" className="hover:text-(--text-main)">
                  Features
                </Link>
              </li>
              <li>
                <Link
                  href="/how-it-works"
                  className="hover:text-(--text-main)"
                >
                  How it works
                </Link>
              </li>
            </ul>
          </div>

          {/* For Universities */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wide">
              For Universities
            </h4>
            <ul className="mt-4 space-y-2 text-sm text-(--text-muted)">
              <li>
                <Link
                  href="/for-universities"
                  className="hover:text-(--text-main)"
                >
                  Integration
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-(--text-main)">
                  CMS & Analytics
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wide">
              Legal
            </h4>
            <ul className="mt-4 space-y-2 text-sm text-(--text-muted)">
              <li>
                <Link href="#" className="hover:text-(--text-main)">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-(--text-main)">
                  GDPR Compliance
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 border-t border-white/10 pt-6 text-center text-sm text-(--text-muted)">
          © {new Date().getFullYear()} Talapker. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
