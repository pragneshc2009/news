import Image from 'next/image';
import { DUMMY_NEWS } from '@/dummy-news';

export default async function NewsDetailPage({ params }) {
  const { slug: newsSlug } = await params;
  const newsItem = DUMMY_NEWS.find((newsItem) => newsItem.slug === newsSlug);

  return (
    <article className="news-article" id="news-detail">
      <header>
        <Image src={`/images/news/${newsItem.image}`} alt={newsItem.title} width={400} height={100} />
        <h1>{newsItem.title}</h1>
        <time dateTime={newsItem.date}>{newsItem.date}</time>
      </header>
      <p>{newsItem.content}</p>
    </article>
  );
}