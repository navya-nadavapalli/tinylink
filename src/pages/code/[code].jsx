import prisma from '../../lib/prisma';
import Link from 'next/link';


export async function getServerSideProps({ params }) {
  const code = params.code;

  const link = await prisma.link.findUnique({
    where: { code },
  });

  if (!link) {
    return { notFound: true };
  }

  return {
    props: {
      link: {
        ...link,
        createdAt: link.createdAt ? link.createdAt.toISOString() : null,
        updatedAt: link.updatedAt ? link.updatedAt.toISOString() : null,
      },
    },
  };
}

export default function CodePage({ link }) {
return (
<div className="container mt-5">
<h2 className="mb-4">Statistics for: {link.code}</h2>


<div className="card p-3">
<p><strong>Target URL:</strong> <a href={link.targetUrl} target="_blank">{link.targetUrl}</a></p>
<p><strong>Total Clicks:</strong> {link.totalClicks}</p>
<p><strong>Last Clicked:</strong> {link.lastClicked ? new Date(link.lastClicked).toLocaleString() : 'Never'}</p>
<p><strong>Created At:</strong> {new Date(link.createdAt).toLocaleString()}</p>
</div>


<Link className="btn btn-secondary mt-3" href="/">Back</Link>
</div>
);
}