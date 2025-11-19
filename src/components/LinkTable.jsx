import Link from 'next/link';


export default function LinkTable({ links, onDelete }) {
if (!links.length) return <p>No links yet.</p>;


return (
<table className="table table-striped">
<thead>
<tr>
<th>Code</th>
<th>Target URL</th>
<th>Clicks</th>
<th>Last Clicked</th>
<th></th>
</tr>
</thead>
<tbody>
{links.map(l => (
<tr key={l.code}>
<td><Link href={`/code/${l.code}`}>{l.code}</Link></td>
<td className="text-truncate" style={{ maxWidth: '260px' }}>{l.targetUrl}</td>
<td>{l.totalClicks}</td>
<td>{l.lastClicked ? new Date(l.lastClicked).toLocaleString() : '—'}</td>
<td>
<button className="btn btn-sm btn-danger" onClick={() => { if (confirm('Delete?')) onDelete(l.code); }}>Delete</button>
</td>
</tr>
))}
</tbody>
</table>
);
}