export default async function NewsDetailPage({ params }) {
  const { id: newsId } = await params;

  return (
    <div>
      <h1>News Details Page</h1>
      <p>News ID: {newsId}</p>
    </div>
  );
}