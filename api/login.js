import { put, list } from '@vercel/blob';

function getCrmHeaders() {
  const token = process.env.CRM_TOKEN || "";
  return {
    "Content-Type": "application/json",
    "Token": token,
    "Authorization": `Bearer ${token}`,
    "X-Affiliate-Token": token,
    "x-token": token
  };
}

// Enable SSL bypass for CRM (as requested)
process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ error: 'Email is required' });
    }

    console.log(`[LOGIN] Attempting login for ${email}`);

    // Check if user exists in Blob
    const prefix = `users/${email}.json`;
    const blobs = await list({ prefix, token: process.env.BLOB_READ_WRITE_TOKEN });
    
    if (!blobs || blobs.blobs.length === 0) {
       console.log(`[LOGIN] User ${email} not found.`);
       return res.status(404).json({ error: 'Account not found. Please sign up.' });
    }

    // User exists. Create a session.
    const sessionToken = crypto.randomUUID();
    const sessionData = {
       email,
       createdAt: new Date().toISOString()
    };
    
    await put(`sessions/${sessionToken}.json`, JSON.stringify(sessionData), {
       access: 'private',
       token: process.env.BLOB_READ_WRITE_TOKEN,
       contentType: 'application/json'
    });

    console.log(`[LOGIN] Success for ${email}. Session created.`);
    
    return res.status(200).json({ sessionToken });

  } catch (error) {
    console.error(`[LOGIN] Error:`, error);
    return res.status(500).json({ error: 'Internal server error' });
  }
}
