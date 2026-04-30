import Link from "next/link";

export default function Home() {
  return (
    <main style={{ padding: "4rem", fontFamily: "sans-serif" }}>
      <h1>AJ Sugatan</h1>
      <p>Designer, strategist, builder.</p>
      <Link href="/about">About →</Link>
    </main>
  );
}