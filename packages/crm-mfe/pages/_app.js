/**
 * Minimal _app.js so that pages/_error.js is used in isolation.
 * Prevents App Router layout/providers from being pulled into Pages Router error bundle.
 */
export default function App({ Component, pageProps }) {
  return <Component {...pageProps} />
}
