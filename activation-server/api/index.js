import fs from 'fs';
import path from 'path';

const filePath = path.resolve('./used_codes.json');

// 自动创建文件
if (!fs.existsSync(filePath)) {
  fs.writeFileSync(filePath, JSON.stringify({ used: [] }, null, 2));
}

export default function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();

  const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

  if (req.method === 'GET') {
    const code = req.query.code?.toUpperCase();
    if (!code || code.length !== 16) return res.json({ valid: false });
    res.json({ valid: !data.used.includes(code) });
  }

  if (req.method === 'POST') {
    const code = req.body.code?.toUpperCase();
    if (!code || code.length !== 16) return res.status(400).json({ success: false });
    if (data.used.includes(code)) return res.json({ success: false });
    data.used.push(code);
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
    res.json({ success: true });
  }
}