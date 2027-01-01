import { DUMMY_NEWS } from "@/dummy-news";
import Image from "next/image";
import { notFound } from 'next/navigation';

export default async function ImagePage({ params }){
    const { slug: newsItemSlug } = await params;
    const newsItem = DUMMY_NEWS.find((newsItem) => newsItem.slug === newsItemSlug);
    
    if (!newsItem) {
        notFound();
    }
    
    return (
        <div className="fullscreen-image">
            <Image
                src={`/images/news/${newsItem.image}`}
                alt={newsItem.title}
                width={1024}
                height={1024}
                style={{ width: "auto", height: "auto" }}
            />
        </div>
    )
}