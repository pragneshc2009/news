import Link from "next/link";
import { getAvailableNewsYears } from "@/lib/news";

export default function ArchivePage() {
    const links = getAvailableNewsYears();

    return (
        <div>
            <header id="archive-header">
                <nav>
                    <ul>
                        {links.map(link => (
                            <li key={link}>
                                <Link href={`/archive/${link}`}>{link}</Link>
                            </li>
                        ))
                        }
                    </ul>
                </nav>
            </header>
        </div>
    );
}