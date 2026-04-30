import Link from "next/link";

export default function About() {
  return (
    <main style={{ padding: "4rem", fontFamily: "sans-serif" }}>
      <h1>About</h1>
      <p>Cognitive Science @ UCSD. Soon to be at Jump Associates.</p>
      <Link href="/">← Home</Link>
    </main>
  );
}