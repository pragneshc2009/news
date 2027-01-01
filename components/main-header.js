import { Suspense } from "react";
import Link from "next/link";
import NavLink from "./nav-link";

export default function MainHeader() {
    return (
        <header id="main-header">
            <div id="logo">
                <Link href="/">NextNews</Link>
            </div>
            <nav>
                <ul>
                    <li>
                        <Suspense fallback={<Link href="/news">News</Link>}>
                            <NavLink href="/news">News</NavLink>
                        </Suspense>
                    </li>
                    <li>
                        <Suspense fallback={<Link href="/archive">Archive</Link>}>
                            <NavLink href="/archive">Archive</NavLink>
                        </Suspense>
                    </li>
                </ul>
            </nav>
        </header>
    );
}