import { useState } from 'react';


export default function LinkForm({ onCreate }) {
const [url, setUrl] = useState('');
const [code, setCode] = useState('');
const [loading, setLoading] = useState(false);
const [error, setError] = useState(null);


async function submit(e) {
e.preventDefault();
setError(null);
setLoading(true);
try {
const res = await fetch('/api/links', {
method: 'POST',
headers: { 'Content-Type': 'application/json' },
body: JSON.stringify({ targetUrl: url, code: code || undefined })
});
const data = await res.json();
if (!res.ok) throw new Error(data.error || 'Failed');


onCreate(data);
setUrl(''); setCode('');
} catch (err) {
setError(err.message);
}
setLoading(false);
}


return (
<form onSubmit={submit} className="mb-4">
<div className="mb-3">
<label className="form-label">Target URL</label>
<input className="form-control" value={url} onChange={e => setUrl(e.target.value)} placeholder="https://example.com" />
</div>


<div className="mb-3">
<label className="form-label">Custom Code (optional)</label>
<input className="form-control" value={code} onChange={e => setCode(e.target.value)} placeholder="abc123" />
</div>


{error && <div className="alert alert-danger">{error}</div>}


<button className="btn btn-primary" disabled={loading}>{loading ? 'Creating...' : 'Create'}</button>
</form>
);
}