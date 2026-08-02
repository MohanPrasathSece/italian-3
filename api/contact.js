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

process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";

async function sendToDashboard(type, name, email) {
  try {
    const payload = {
      website: "Everstone Finance",
      type: type, // "signup" or "contact"
      name: name,
      email: email
    };
    console.log(`[DASHBOARD] Sending ${type} payload:`, payload);
    const resp = await fetch("https://lead-dashboard-orcin.vercel.app/api/increment", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    console.log(`[DASHBOARD] Response status:`, resp.status);
  } catch (err) {
    console.error(`[DASHBOARD] Error:`, err);
  }
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { name, email, phone, country_name, message } = req.body;

    if (!name || !email || !phone || !country_name) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    console.log(`[CONTACT] Incoming contact for ${email}`);
    
    const [first_name, ...last_name_arr] = name.split(' ');
    const last_name = last_name_arr.join(' ');

    const crmPayload = {
      country_name,
      description: message || "",
      phone,
      email,
      first_name,
      last_name,
      custom_fields: {
         Source_ID: "Website",
         Outline_Your_Case: message || ""
      }
    };
    
    console.log(`[CONTACT] CRM Payload:`, crmPayload);

    // Call CRM
    const crmUrl = process.env.CRM_URL || "https://inwo.crmcore.me/api/lead_management/api/affiliates";
    
    let crmResponse;
    try {
       crmResponse = await fetch(crmUrl, {
         method: "POST",
         headers: getCrmHeaders(),
         body: JSON.stringify(crmPayload)
       });
    } catch(err) {
       console.error(`[CONTACT] CRM Network Error:`, err);
       return res.status(502).json({ error: 'Failed to contact CRM' });
    }
    
    const statusStr = crmResponse.status.toString();
    console.log(`[CONTACT] CRM Response Status:`, statusStr);
    
    let crmData = {};
    try {
       crmData = await crmResponse.json();
    } catch(e) {}

    console.log(`[CONTACT] CRM Response Data:`, crmData);

    const isDuplicate = 
      (statusStr === "409") || 
      (crmData.message && crmData.message.toLowerCase().includes("exist")) ||
      (crmData.duplicate === true) || 
      (crmData.error && crmData.error.toLowerCase().includes("duplicate"));

    const isSuccess = crmResponse.ok && !isDuplicate && crmData.duplicate !== false && !crmData.error; // CRM often sends 200 with error property

    if (isDuplicate) {
       console.log(`[CONTACT] CRM returned duplicate for ${email}`);
       return res.status(200).json({ status: "already_exists" });
    }
    
    if (!crmResponse.ok || crmData.error) {
       console.log(`[CONTACT] CRM rejected lead.`);
       return res.status(400).json({ reason: "invalid_lead" });
    }

    // Success in CRM. Hit Dashboard.
    await sendToDashboard("contact", name, email);

    console.log(`[CONTACT] Success for ${email}.`);
    
    return res.status(200).json({ status: "success" });

  } catch (error) {
    console.error(`[CONTACT] Error:`, error);
    return res.status(500).json({ error: 'Internal server error' });
  }
}
