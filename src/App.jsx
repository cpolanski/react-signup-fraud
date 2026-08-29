import FaceSeekWidget from "./FaceSeekWidget.jsx";

const REF = import.meta.env.VITE_FACESEEK_REF || "YOURCODE";

export default function App() {
  return (
    <main style={{ maxWidth: 720, margin: "2rem auto", padding: "0 1rem", font: "16px/1.6 system-ui" }}>
      <h1>Synthetic faces at sign-up</h1>
      <p>A blog post series about fake sign-ups, with a detector demo.</p>
      <FaceSeekWidget kind="face" refCode={REF} />
      <p><small>Demo only; production fraud checks need proper vendors.</small></p>
    </main>
  );
}
