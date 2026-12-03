import { removeBackground } from "@imgly/background-removal";
import { useEffect, useRef, useState } from "react";
import { FiDownload, FiImage, FiLayers, FiRotateCcw, FiUpload } from "react-icons/fi";
import Header from "./components/Header";
import Footer from "./components/Footer";

export default function App() {
  const [original, setOriginal] = useState<{ url: string; name: string } | null>(null);
  const [result, setResult] = useState<string | null>(null);
  const [processing, setProcessing] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState("");
  const fileInput = useRef<HTMLInputElement>(null);

  useEffect(() => () => { if (original) URL.revokeObjectURL(original.url); }, [original]);
  useEffect(() => () => { if (result) URL.revokeObjectURL(result); }, [result]);

  async function selectImage(file?: File) {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("Choose an image file, such as a JPG, PNG or WebP.");
      return;
    }
    setError("");
    setOriginal({ url: URL.createObjectURL(file), name: file.name });
    setProcessing(true);
    try {
      const blob = await removeBackground(file);
      setResult(URL.createObjectURL(blob));
    } catch (error) {
      console.error("Background removal failed", error);
      setError("Couldn’t remove the background. Check your connection and try again.");
    } finally {
      setProcessing(false);
    }
  }

  function reset() {
    setOriginal(null);
    setResult(null);
    setError("");
    if (fileInput.current) fileInput.current.value = "";
  }

  return (
    <>
      <Header />
      <main className="wrap">
        <div>
          <p className="command"><b>$</b> ./magic-bg-remover</p>
          <h1>Background<br />remover</h1>
          <p className="intro">Drop in a photo. Keep the subject and save it as a transparent PNG.</p>
          <p className="privacy"><FiLayers aria-hidden="true" /> Your image stays in your browser.</p>
        </div>
        <section className="window" aria-label="Image workspace">
          <div className="window-bar"><span className="lights" aria-hidden="true" />image workspace</div>
          <input hidden type="file" accept="image/*" ref={fileInput}
            onChange={(event) => void selectImage(event.target.files?.[0])} />
          {original ? (
            <div className="work-area">
              <div className="comparison">
                <figure><figcaption>Original</figcaption><div className="preview"><img src={original.url} alt="Original upload" /></div></figure>
                <figure><figcaption>Cutout</figcaption><div className="preview checker">
                  {result ? <img src={result} alt="Subject with background removed" /> :
                    <span className="waiting" role="status">{processing ? "Processing…" : "No cutout yet"}</span>}
                </div></figure>
              </div>
              <div className="actions">
                <button className="action" disabled={processing} onClick={reset}><FiRotateCcw /> New image</button>
                {result && <a className="action primary" href={result} download="processed-image.png"><FiDownload /> Download PNG</a>}
              </div>
            </div>
          ) : (
            <div className="work-area">
              <button type="button" className={dragging ? "drop dragging" : "drop"}
                onClick={() => fileInput.current?.click()}
                onDragOver={(event) => { event.preventDefault(); setDragging(true); }}
                onDragLeave={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node)) setDragging(false); }}
                onDrop={(event) => { event.preventDefault(); setDragging(false); void selectImage(event.dataTransfer.files[0]); }}>
                <span className="art" aria-hidden="true"><span className="layer back" /><span className="layer front checker"><FiImage /></span></span>
                <strong>{dragging ? "Drop to open" : "Drop an image here"}</strong>
                <span className="formats">JPG, PNG, WebP</span>
                <span className="action primary"><FiUpload /> Choose image</span>
              </button>
            </div>
          )}
          {error && <p role="alert" className="error">{error}</p>}
          <div className="file-bar"><span className="file-name">{original?.name ?? "No file selected"}</span><span>Output / PNG</span></div>
        </section>
      </main>
      <Footer />
    </>
  );
}
