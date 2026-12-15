export default async (request) => {
  if (request.method !== 'POST') {
    return Response.json({ error: 'Method not allowed' }, { status: 405 });
  }

  const formData = await request.formData();
  const enquiry = {
    fullName: formData.get('fullName'),
    phone: formData.get('phone'),
    email: formData.get('email'),
    location: formData.get('location'),
    requiredService: formData.get('requiredService'),
    projectType: formData.get('projectType'),
    projectDescription: formData.get('projectDescription'),
    startDate: formData.get('startDate'),
    files: formData.getAll('projectFiles').map((file) => ({
      name: file.name,
      type: file.type,
      size: file.size,
    })),
    receivedAt: new Date().toISOString(),
  };

  // Connect this provider to a database/email service before production launch.
  // The browser receives a safe error until ENQUIRY_PROVIDER_URL is configured.
  const providerUrl = process.env.ENQUIRY_PROVIDER_URL;
  if (!providerUrl) {
    console.info('Enquiry received; provider is not configured.', enquiry);
    return Response.json({ error: 'Enquiry provider is not configured yet.' }, { status: 503 });
  }

  const providerResponse = await fetch(providerUrl, {
    method: 'POST',
    body: JSON.stringify(enquiry),
    headers: { 'content-type': 'application/json' },
  });

  if (!providerResponse.ok) {
    return Response.json({ error: 'Enquiry provider rejected the request.' }, { status: 502 });
  }

  return Response.json({ ok: true }, { status: 201 });
};
