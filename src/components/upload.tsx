"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

const TYPES = ["application/pdf", "text/plain", "image/png", "image/jpeg"];

export function Upload({ caseId, userId }: { caseId: string; userId: string }) {
  const router = useRouter();
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  async function upload(file: File) {
    if (!TYPES.includes(file.type)) return setStatus("Use a PDF, TXT, PNG or JPG file.");
    if (file.size > 10 * 1024 * 1024) return setStatus("Files must be 10 MB or smaller.");
    setBusy(true); setStatus("Uploading…");
    const supabase = createClient();
    const path = `${userId}/${caseId}/${crypto.randomUUID()}-${file.name.replace(/[^\w.-]+/g, "_").slice(-100)}`;
    const up = await supabase.storage.from("cc-documents").upload(path, file, { contentType: file.type });
    let error = up.error?.message;
    if (!error) {
      const row = await supabase.from("cc_documents").insert({ case_id: caseId, name: file.name, path, mime_type: file.type, size_bytes: file.size });
      if (row.error) { error = row.error.message; await supabase.storage.from("cc-documents").remove([path]); }
    }
    setBusy(false); setStatus(error ?? "Uploaded.");
    router.refresh();
  }
  return (
    <div className="card">
      <label className="label">Upload a document (PDF, TXT, PNG, JPG up to 10 MB)
        <input className="input" type="file" accept={TYPES.join(",")} disabled={busy}
          onChange={(e) => { const f = e.target.files?.[0]; if (f) void upload(f); e.target.value = ""; }} />
      </label>
      {status && <p role="status" className="mt-2 text-sm">{status}</p>}
    </div>
  );
}
