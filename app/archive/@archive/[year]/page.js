import NewsList from "@/components/news-list";
import { getNewsForYear } from "@/lib/news";

export default async function FilteredNewsPage({ params }) {
    const { year: newsYear } = await params;
    const news = getNewsForYear(newsYear);

    return (
        <NewsList news={news} />
    );
}