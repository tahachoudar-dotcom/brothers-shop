import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html>
      <Head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var savedTheme = localStorage.getItem('brothers_shop_theme');
                  var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                  var theme = savedTheme || (prefersDark ? 'dark' : 'light');

                  if (theme === 'dark') {
                    document.documentElement.classList.add('dark');
                    document.documentElement.setAttribute('data-theme', 'dark');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
        {/* Favicons */}
        <link rel="icon" href="/favicon-v3-dark.jpeg" sizes="32x32" media="(prefers-color-scheme: dark)" />
        <link rel="icon" href="/favicon-v3-dark.jpeg" sizes="192x192" media="(prefers-color-scheme: dark)" />
        <link rel="icon" href="/favicon-v3-light.jpeg" sizes="32x32" media="(prefers-color-scheme: light)" />
        <link rel="icon" href="/favicon-v3-light.jpeg" sizes="192x192" media="(prefers-color-scheme: light)" />
        <link rel="apple-touch-icon" href="/favicon-v3-light.jpeg" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
