import Link from "next/link";
import Button from "./Button";

export default function Navbar(){
    
    return(
        <header className="w-full border-b border-white/10">
            <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
                {/*Logo / Brand */}
                <Link href="/"
                className="text-lg font-semibold tracking-wide">
                    Talapker
                </Link>


                {/*Navigation*/}
                <nav className="md:flex items-center gap-6 text-sm text-(--text-muted)">
                    <Link href="/features" className="hover:text-(--text-main)">
                        How it works
                    </Link>

                    <Link href="/for-universities" className="hover:text-(--text-main)">
                        For Universities
                    </Link>
                </nav>


                {/* CTA*/}
                <Button variant="primary">
                    Try assistant
                </Button>
            </div>
        </header>
    );
}