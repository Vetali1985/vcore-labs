/** Static-export friendly root redirect — `redirect()` is not emitted for `output: "export"`. */
export default function RootPage() {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta httpEquiv="refresh" content="0;url=/en/" />
        <meta name="robots" content="noindex" />
        <link rel="canonical" href="/en/" />
        <title>VCore_Labs</title>
      </head>
      <body>
        <p>
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a href="/en/">Continue to VCore_Labs</a>
        </p>
        <script
          dangerouslySetInnerHTML={{
            __html: "location.replace('/en/');",
          }}
        />
      </body>
    </html>
  );
}
