import prisma from "../../../lib/prisma";

import { CODE_REGEX, isValidUrl, generateCode } from '../../../lib/validators';


export default async function handler(req, res) {
if (req.method === 'GET') {
const links = await prisma.link.findMany({ orderBy: { createdAt: 'desc' } });
return res.status(200).json(links);
}


if (req.method === 'POST') {
const { targetUrl, code } = req.body;


if (!targetUrl || !isValidUrl(targetUrl)) return res.status(400).json({ error: 'Invalid URL' });


let final = code;


if (final) {
if (!CODE_REGEX.test(final)) return res.status(400).json({ error: 'Code must be 6-8 alphanumeric chars' });
} else {
// generate
for (let i = 0; i < 5; i++) {
const tryCode = generateCode(6 + Math.floor(Math.random() * 3));
const exists = await prisma.link.findUnique({ where: { code: tryCode } });
if (!exists) { final = tryCode; break; }
}
}


const exists = await prisma.link.findUnique({ where: { code: final } });
if (exists) return res.status(409).json({ error: 'Code already exists' });


const created = await prisma.link.create({
data: { code: final, targetUrl }
});


return res.status(201).json(created);
}


res.status(405).end();
}