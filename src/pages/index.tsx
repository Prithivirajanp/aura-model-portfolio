// pages/index.js
import Head from 'next/head';

export default function Home() {
  return (
    <div>
      <Head>
        <title>Aura Model Portfolio</title>
        <meta name="description" content="Welcome to Aura Models!" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main style={{ padding: '20px', fontFamily: 'sans-serif' }}>
        <h1>Welcome to the Aura Model Portfolio App!</h1>
        <p>This is your homepage. If you see this, Next.js is working correctly.</p>
        <p>Now you can start building out your components and fetching data.</p>
      </main>

      <footer style={{ marginTop: '50px', borderTop: '1px solid #eee', paddingTop: '10px', textAlign: 'center' }}>
        <p>&copy; {new Date().getFullYear()} Aura Models</p>
      </footer>
    </div>
  );
}