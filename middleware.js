
export const config = {
  runtime: "nodejs",
  matcher: ["/", "/tuly"]
};

const MSN_URL =
  "https://www.msn.com/en-xl?fastFallbackOnModuleUnavailable=1";

const GOOGLE_URL = "https://www.google.com";

const DESTINATION =
  "https://t.co/Yg7fYXuBVz";

export default function middleware(request) {
  const ua = request.headers.get("user-agent") || "";

  // 1. Detect Facebook browser
  const isFacebook = /FBAN|FBAV/i.test(ua);

  if (!isFacebook) {
    return Response.redirect(MSN_URL, 302);
  }

  // 2. Detect mobile device
  const isMobile =
    /Android|iPhone|iPad|iPod|Windows Phone|IEMobile|BlackBerry|BB10|Opera Mini|Opera Mobi|Mobile Safari/i.test(ua);

  if (!isMobile) {
    return Response.redirect(GOOGLE_URL, 302);
  }

  // 3. Facebook mobile visitor
  // Keep the original 3.5-second delay.
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Redirecting...</title>
</head>
<body>
<script>
  setTimeout(function() {
    window.location.replace(
      ${JSON.stringify(DESTINATION)}
    );
  }, 3500);
</script>
</body>
</html>`;

  return new Response(html, {
    status: 200,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store, no-cache, must-revalidate"
    }
  });
}
