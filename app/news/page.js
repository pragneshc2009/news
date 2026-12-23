import Link from "next/link";

export default function NewsPage() {
  return (
    <div id="news">
      <h1>News Page</h1>
      <ul>
        <li>
            <Link href="/news/first-news">News Item 1</Link>
        </li>
        <li>
            <Link href="/news/second-news">News Item 2</Link>
        </li>
        <li>
            <Link href="/news/third-news">News Item 3</Link>
        </li>
      </ul>
    </div>
  );
}