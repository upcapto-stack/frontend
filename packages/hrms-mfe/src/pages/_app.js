/** Minimal _app.js so pages/_error.js is used in isolation. */
export default function App({ Component, pageProps }) {
  return <Component {...pageProps} />
}
