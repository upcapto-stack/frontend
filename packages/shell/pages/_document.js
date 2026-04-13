import Document, { Html, Head, Main, NextScript } from 'next/document'

/** Required alongside `pages/_app.js` / `pages/_error.js` so the Pages Router build emits a full pages manifest (Next 15 dev). */
export default class ShellDocument extends Document {
  render() {
    return (
      <Html lang="en">
        <Head />
        <body>
          <Main />
          <NextScript />
        </body>
      </Html>
    )
  }
}
