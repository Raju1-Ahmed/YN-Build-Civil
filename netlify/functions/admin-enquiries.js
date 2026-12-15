export default async (request) => {
  if (request.method !== 'GET') {
    return Response.json({ error: 'Method not allowed' }, { status: 405 });
  }

  // Replace this placeholder with authenticated database reads before launch.
  return Response.json({
    ok: false,
    enquiries: [],
    message: 'Admin enquiry storage is not configured yet.',
  }, { status: 503 });
};
