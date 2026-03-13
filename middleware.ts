import createMiddleware from "next-intl/middleware";
import { routing } from "./src/i18n/routing";

export default createMiddleware(routing);

export const config = {
  // Match all pathnames except for:
  // - api routes
  // - _next/static (static files)
  // - _next/image (image optimization files)
  // - favicon.ico, robots.txt, sitemap.xml
  matcher: ["/", "/(ru|en)/:path*", "/((?!api|_next|_vercel|.*\\..*).*)"],
};
