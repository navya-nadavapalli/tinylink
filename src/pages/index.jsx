import { useEffect, useState } from 'react';
import LinkForm from '../components/LinkForm';
import LinkTable from '../components/LinkTable';


export default function Home() {
const [links, setLinks] = useState([]);
const [loading, setLoading] = useState(true);


async function load() {
const res = await fetch('/api/links');
const data = await res.json();
setLinks(data);
setLoading(false);
}


useEffect(() => { load(); }, []);


return (
<div className="container mt-5">
<h1 className="mb-4">TinyLink Dashboard</h1>


<div className="card p-3 mb-4">
<LinkForm onCreate={link => setLinks([link, ...links])} />
</div>


<div className="card p-3">
{loading ? <p>Loading...</p> : <LinkTable links={links} onDelete={async c => {
const res = await fetch(`/api/links/${c}`, { method:'DELETE'});
if (res.status === 204) setLinks(links.filter(l => l.code !== c));
}} />}
</div>
</div>
);
}