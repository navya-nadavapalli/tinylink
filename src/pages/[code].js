import prisma from '../lib/prisma';


export async function getServerSideProps({ params }) {
const { code } = params;
const link = await prisma.link.findUnique({ where: { code } });


if (!link) return { notFound: true };


await prisma.link.update({
where: { code },
data: { totalClicks: { increment: 1 }, lastClicked: new Date() }
});


return {
redirect: { destination: link.targetUrl, permanent: false }
};
}
export default function Page() { return null; }