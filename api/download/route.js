export function GET(request) {
  const ua = request.headers.get("user-agent") || "";

  const IOS = "https://apps.apple.com/us/app/viettelsmartbox/id6753664887";
  const ANDROID = "https://play.google.com/store/apps/details?id=com.viettelpost.smartbox";

  if (/iPhone|iPad|iPod/i.test(ua)) {
    return Response.redirect(IOS, 302);
  }

  if (/Android/i.test(ua)) {
    return Response.redirect(ANDROID, 302);
  }

  return Response.redirect("https://viettelpost.vn", 302);
}