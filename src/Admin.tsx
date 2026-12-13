import { useEffect, useState } from "react";
import { db } from "./db";
import { modules, type Entry } from "./data";
import { Link } from "react-router-dom";
import { seoDescription, seoTitle } from "./site";
const empty = (kind: string): Entry => ({
  id: crypto.randomUUID(),
  kind,
  title: "",
  slug: "",
  body: "",
  status: "draft",
  image: "",
  metadata: {},
  updated_at: new Date().toISOString(),
});
const CMS_EMAIL = "cms@adoptujmnie.pl";
export default function Admin() {
  const [password, setPassword] = useState(""),
    [ready, setReady] = useState(false),
    [authorized, setAuthorized] = useState(false),
    [message, setMessage] = useState(""),
    [kind, setKind] = useState("animals"),
    [entries, setEntries] = useState<Entry[]>([]),
    [edit, setEdit] = useState<Entry | null>(null),
    [search, setSearch] = useState(""),
    [busy, setBusy] = useState(false),
    [aiBusy, setAiBusy] = useState(false),
    [fbBusy, setFbBusy] = useState(false),
    [aiSource, setAiSource] = useState(""),
    [revisions, setRevisions] = useState<any[]>([]),
    [media, setMedia] = useState<any[]>([]);
  async function check() {
    const {
      data: { user },
    } = await db.auth.getUser();
    if (user) {
      const { data } = await db
        .from("cms_members")
        .select("role")
        .eq("user_id", user.id)
        .maybeSingle();
      setAuthorized(!!data);
      if (!data) setMessage("To konto nie ma uprawnień redakcyjnych.");
    } else setAuthorized(false);
    setReady(true);
  }
  useEffect(() => {
    check();
    const { data } = db.auth.onAuthStateChange(() => {
      setTimeout(check, 0);
    });
    return () => data.subscription.unsubscribe();
  }, []);
  async function refresh() {
    const { data, error } = await db
      .from("content")
      .select("*")
      .eq("kind", kind)
      .order("updated_at", { ascending: false });
    if (error) setMessage(error.message);
    else setEntries(data || []);
  }
  useEffect(() => {
    if (authorized) {
      refresh();
      setEdit(null);
      setRevisions([]);
    }
  }, [kind, authorized]);
  async function login(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    let { error } = await db.auth.signInWithPassword({
      email: CMS_EMAIL,
      password,
    });
    let errorMessage = error?.message || "";

    // The technical editor account is provisioned on the first successful use.
    // The e-mail is intentionally not exposed in the CMS form.
    if (error) {
      const signup = await db.auth.signUp({
        email: CMS_EMAIL,
        password,
      });
      error = signup.error;
      errorMessage = error?.message || "";
      if (!error && signup.data.session) {
        const bootstrap = await db.rpc("bootstrap_password_cms_editor");
        errorMessage = bootstrap.error?.message || "";
      }
      if (!error && !signup.data.session) {
        setMessage("Konto techniczne wymaga potwierdzenia poczty w Supabase.");
        setBusy(false);
        return;
      }
    } else {
      const bootstrap = await db.rpc("bootstrap_password_cms_editor");
      errorMessage = bootstrap.error?.message || "";
    }
    setMessage(errorMessage || "Zalogowano.");
    setBusy(false);
  }
  async function save(e: React.FormEvent) {
    e.preventDefault();
    if (!edit) return;
    if(edit.image && !/^https:\/\//.test(edit.image) && !/^\/[a-zA-Z0-9/_.,-]+$/.test(edit.image)){setMessage('Zdjęcie musi mieć adres HTTPS lub lokalną ścieżkę.');return;}
    setBusy(true);
    const metadata = { ...(edit.metadata || {}) };
    const description = seoDescription(edit.title, edit.body, metadata.summary || metadata.seo);
    metadata.seo_title = metadata.seo_title || seoTitle(edit.title);
    metadata.seo_description = metadata.seo_description || description;
    metadata.og_title = metadata.og_title || metadata.seo_title;
    metadata.og_description = metadata.og_description || metadata.seo_description;
    if (edit.status === "published" && !metadata.published_at) metadata.published_at = new Date().toISOString();
    const normalized = { ...edit, metadata };
    const { error } = await db
      .from("content")
      .upsert({ ...normalized, updated_at: new Date().toISOString() });
    setMessage(error ? error.message : "Zapisano treść.");
    if (!error) {
      await refresh();
      setEdit(null);
    }
    setBusy(false);
  }
  async function generateWithGemini() {
    if (!edit) return;
    const source = aiSource.trim() || edit.body.trim();
    if (source.length < 20) {
      setMessage("Dodaj materiał źródłowy, z którego można przygotować tekst.");
      return;
    }
    setAiBusy(true);
    setMessage("Gemini przygotowuje tekst i sprawdza jego format.");
    const {
      data: { session },
    } = await db.auth.getSession();
    if (!session?.access_token) {
      setMessage("Sesja redakcyjna wygasła. Zaloguj się ponownie.");
      setAiBusy(false);
      return;
    }
    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          Authorization: `Bearer ${session.access_token}`,
        },
        body: JSON.stringify({ source }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result.ok) {
        setMessage(result.error || "Nie udało się wygenerować tekstu.");
        return;
      }
      const generated = result.result;
      setEdit({
        ...edit,
        title: generated.title,
        slug: generated.suggestedSlug || edit.slug,
        body: `${generated.lead}\n\n${generated.body}\n\n${generated.cta}`,
        metadata: {
          ...edit.metadata,
          summary: generated.summary,
          cta: generated.cta,
          ai_provenance: JSON.stringify(result.provenance),
        },
      });
      setMessage("Tekst wygenerowany. Przejrzyj go i zapisz jako szkic albo opublikuj.");
    } catch {
      setMessage("Nie udało się połączyć z generatorem Gemini.");
    } finally {
      setAiBusy(false);
    }
  }
  async function publishToFacebook() {
    if (!edit || !entries.some((entry) => entry.id === edit.id)) {
      setMessage("Najpierw zapisz wpis jako szkic.");
      return;
    }
    setFbBusy(true);
    setMessage("Przekazuję gotowy wpis do osobnego konektora Facebooka.");
    const {
      data: { session },
    } = await db.auth.getSession();
    if (!session?.access_token) {
      setMessage("Sesja redakcyjna wygasła. Zaloguj się ponownie.");
      setFbBusy(false);
      return;
    }
    try {
      const response = await fetch("/api/publish-facebook", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          Authorization: `Bearer ${session.access_token}`,
        },
        body: JSON.stringify({
          message: edit.body,
          image: edit.image ? new URL(edit.image, window.location.origin).toString() : "",
          link: `${window.location.origin}/historia/${edit.slug}`,
        }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result.ok) {
        setMessage(result.error || "Nie udało się opublikować wpisu na Facebooku.");
        return;
      }
      const next = {
        ...edit,
        metadata: {
          ...edit.metadata,
          facebook_post_id: result.postId,
          facebook_published_at: new Date().toISOString(),
        },
      };
      const { error } = await db.from("content").upsert({ ...next, updated_at: new Date().toISOString() });
      setEdit(next);
      setMessage(error ? `Opublikowano, ale nie zapisano identyfikatora: ${error.message}` : "Opublikowano na skonfigurowanej stronie Facebooka.");
    } catch {
      setMessage("Nie udało się połączyć z konektorem Facebooka. Szkic pozostał w CMS.");
    } finally {
      setFbBusy(false);
    }
  }
  async function upload(file: File) {
    setBusy(true);
    const name =
      crypto.randomUUID() + "-" + file.name.replace(/[^a-zA-Z0-9._-]/g, "-");
    const { error } = await db.storage.from("media").upload(name, file);
    if (error) setMessage(error.message);
    else {
      const { data } = db.storage.from("media").getPublicUrl(name);
      if (edit) setEdit({ ...edit, image: data.publicUrl });
      setMessage("Przesłano plik. " + data.publicUrl);
      await loadMedia();
    }
    setBusy(false);
  }
  async function loadMedia() {
    const { data, error } = await db.storage
      .from("media")
      .list("", {
        limit: 100,
        sortBy: { column: "created_at", order: "desc" },
      });
    if (error) setMessage(error.message);
    else setMedia(data || []);
  }
  async function history(id: string) {
    const { data, error } = await db
      .from("revisions")
      .select("*")
      .eq("content_id", id)
      .order("created_at", { ascending: false });
    if (error) setMessage(error.message);
    else setRevisions(data || []);
  }
  if (!ready) return <div className="login">Sprawdzanie sesji…</div>;
  if (!authorized)
    return (
      <div className="login">
        <Link to="/">
          <img src="/logo.png" alt="Adoptuj Mnie" />
        </Link>
        <h1>
          Tu zaczynają się
          <br />
          <em>dobre historie.</em>
        </h1>
        <p>Panel redakcyjny Stowarzyszenia Adoptuj Mnie</p>
        <form onSubmit={login}>
          <label>
            Hasło
            <input
              type="password"
              autoComplete="off"
              autoFocus
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>
          <button className="button" disabled={busy}>
            Zaloguj się
          </button>
          <p role="status">{message}</p>
        </form>
        <Link to="/">Powrót do strony</Link>
      </div>
    );
  return (
    <div className="cms">
      <aside>
        <Link to="/">
          <img src="/logo.png" alt="Adoptuj Mnie" />
        </Link>
        <p>PRACOWNIA DOBRYCH HISTORII</p>
        {modules.map(([k, label]) => (
          <button
            className={kind === k ? "active" : ""}
            onClick={() => setKind(k)}
            key={k}
          >
            {label}
          </button>
        ))}
        <button
          className={kind === "media" ? "active" : ""}
          onClick={() => {
            setKind("media");
            loadMedia();
          }}
        >
          Biblioteka mediów
        </button>
        <button onClick={() => db.auth.signOut()}>Wyloguj</button>
      </aside>
      <div className="cms-main">
        <div className="cms-heading">
          <div>
            <span className="section-label">PANEL REDAKCYJNY</span>
            <h1>
              {kind === "media"
                ? "Media"
                : modules.find((m) => m[0] === kind)?.[1]}
            </h1>
          </div>
          <Link to="/">Zobacz stronę ↗</Link>
        </div>
        <p role="status" className="status">
          {message}
        </p>
        {kind === "media" ? (
          <>
            <label className="upload">
              Dodaj zdjęcie lub PDF (do 10 MB)
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp,application/pdf"
                disabled={busy}
                onChange={(e) =>
                  e.target.files?.[0] && upload(e.target.files[0])
                }
              />
            </label>
            <div className="media-grid">
              {media.map((m) => {
                const url = db.storage.from("media").getPublicUrl(m.name)
                  .data.publicUrl;
                return (
                  <a key={m.id} href={url} target="_blank" rel="noreferrer">
                    {m.metadata?.mimetype?.startsWith("image") && (
                      <img src={url} alt={m.name} />
                    )}
                    <p>{m.name}</p>
                  </a>
                );
              })}
            </div>
          </>
        ) : edit ? (
          <form className="editor" onSubmit={save}>
            <div className="editor-toolbar">
              <button type="button" onClick={() => setEdit(null)}>
                Wróć do listy
              </button>
              <button type="button" onClick={() => history(edit.id)}>
                Historia zmian
              </button>
              <button className="button" disabled={busy}>
                Zapisz
              </button>
              <button type="button" className="button light" disabled={fbBusy || busy} onClick={publishToFacebook}>
                {fbBusy ? "Publikuję…" : "Opublikuj na Facebooku"}
              </button>
            </div>
            <section className="ai-writer">
              <span className="section-label">REDAKCJA AI • JTD</span>
              <h2>Wygeneruj tekst, który prowadzi do pomocy.</h2>
              <p>
                Gemini wykorzysta tylko poniższy materiał. Nie dopisuje faktów,
                usuwa hashtagi i pilnuje polskich cudzysłowów oraz znaku –.
              </p>
              <textarea
                rows={7}
                placeholder="Wklej surowy wpis, notatkę, opis zwierzęcia albo informacje do redakcji…"
                value={aiSource}
                onChange={(e) => setAiSource(e.target.value)}
              />
              <button type="button" className="button" disabled={aiBusy || busy} onClick={generateWithGemini}>
                {aiBusy ? "Generuję…" : "Generuj w stylu JTD"}
              </button>
            </section>
            <label>
              Tytuł
              <input
                required
                value={edit.title}
                onChange={(e) => setEdit({ ...edit, title: e.target.value })}
              />
            </label>
            <div className="editor-row">
              <label>
                Adres (slug)
                <input
                  required
                  pattern="[a-z0-9-]+"
                  value={edit.slug}
                  onChange={(e) => setEdit({ ...edit, slug: e.target.value })}
                />
              </label>
              <label>
                Status
                <select
                  value={edit.status}
                  onChange={(e) => setEdit({ ...edit, status: e.target.value })}
                >
                  <option value="draft">Szkic</option>
                  <option value="published">Opublikowany</option>
                  <option value="archived">Archiwum</option>
                </select>
              </label>
            </div>
            <label>
              Krótki opis
              <input
                value={edit.metadata.summary || ""}
                onChange={(e) =>
                  setEdit({
                    ...edit,
                    metadata: { ...edit.metadata, summary: e.target.value },
                  })
                }
              />
            </label>
            <label>
              Treść
              <textarea
                rows={16}
                value={edit.body}
                onChange={(e) => setEdit({ ...edit, body: e.target.value })}
              />
            </label>
            <label>
              Zdjęcie – adres URL
              <input
                type="text"
                value={edit.image}
                onChange={(e) => setEdit({ ...edit, image: e.target.value })}
              />
            </label>
            <label>
              Lub prześlij zdjęcie
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                disabled={busy}
                onChange={(e) =>
                  e.target.files?.[0] && upload(e.target.files[0])
                }
              />
            </label>
            {edit.image && (
              <img
                className="editor-image"
                src={edit.image}
                alt="Podgląd zdjęcia"
              />
            )}
            {kind === 'settings' && <div className="editor-row"><label>Druga linia hasła<input value={edit.metadata.accent||''} onChange={e=>setEdit({...edit,metadata:{...edit.metadata,accent:e.target.value}})}/></label><label>Opis alternatywny zdjęcia<input value={edit.metadata.alt||''} onChange={e=>setEdit({...edit,metadata:{...edit.metadata,alt:e.target.value}})}/></label></div>}
            {kind === "animals" && (
              <div className="editor-row">
                {[
                  ["species", "Gatunek"],
                  ["age", "Wiek"],
                  ["sex", "Płeć"],
                  ["city", "Miejscowość"],
                  ["needs", "Potrzeby"],
                  ["adoption_status", "Status adopcji"],
                ].map(([key, label]) => (
                  <label key={key}>
                    {label}
                    <input
                      value={edit.metadata[key] || ""}
                      onChange={(e) =>
                        setEdit({
                          ...edit,
                          metadata: { ...edit.metadata, [key]: e.target.value },
                        })
                      }
                    />
                  </label>
                ))}
              </div>
            )}
            <label>
              Źródło / dokumentacja zgody
              <input
                value={edit.metadata.source || ""}
                onChange={(e) =>
                  setEdit({
                    ...edit,
                    metadata: { ...edit.metadata, source: e.target.value },
                  })
                }
              />
            </label>
            <div className="editor-row">
              <label>
                Tytuł SEO
                <input
                  maxLength={60}
                  value={edit.metadata.seo_title || ""}
                  onChange={(e) => setEdit({ ...edit, metadata: { ...edit.metadata, seo_title: e.target.value } })}
                />
              </label>
              <label>
                Opis SEO
                <input
                  maxLength={170}
                  value={edit.metadata.seo_description || edit.metadata.seo || ""}
                  onChange={(e) => setEdit({ ...edit, metadata: { ...edit.metadata, seo_description: e.target.value, seo: e.target.value } })}
                />
              </label>
            </div>
            {revisions.length > 0 && (
              <div>
                <h2>Poprzednie wersje</h2>
                {revisions.map((r) => (
                  <div className="revision" key={r.id}>
                    <span>
                      {new Date(r.created_at).toLocaleString("pl-PL")} –{" "}
                      {r.snapshot.title}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setEdit(r.snapshot);
                        setMessage(
                          "Wczytano poprzednią wersję. Zapisz, aby ją przywrócić.",
                        );
                      }}
                    >
                      Wczytaj wersję
                    </button>
                  </div>
                ))}
              </div>
            )}
          </form>
        ) : (
          <>
            <div className="list-toolbar">
              <input
                aria-label="Szukaj treści"
                placeholder="Szukaj po tytule…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <button
                className="button"
                onClick={() => {
                  setEdit(empty(kind));
                  setRevisions([]);
                }}
              >
                Dodaj treść +
              </button>
            </div>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Tytuł</th>
                    <th>Status</th>
                    <th>Aktualizacja</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {entries
                    .filter((e) =>
                      e.title.toLowerCase().includes(search.toLowerCase()),
                    )
                    .map((e) => (
                      <tr key={e.id}>
                        <td>{e.title}</td>
                        <td>
                          {
                            {
                              draft: "Szkic",
                              published: "Opublikowany",
                              archived: "Archiwum",
                            }[e.status]
                          }
                        </td>
                        <td>
                          {new Date(e.updated_at).toLocaleDateString("pl-PL")}
                        </td>
                        <td>
                          <button
                            onClick={() => {
                              setEdit(e);
                              setRevisions([]);
                            }}
                          >
                            Edytuj
                          </button>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
              {entries.length === 0 && (
                <p className="empty">
                  Tu pojawią się Twoje treści. Dodaj pierwszy wpis jako szkic.
                </p>
              )}
            </div>
            <p>
              Opublikowane wpisy mają własny adres: /historia/adres-wpisu.
              Zwierzęta pojawiają się także w katalogu adopcyjnym.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
