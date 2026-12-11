import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import { listPreviewRequests, updatePreviewRequest } from "@/lib/preview.functions";
import { PREVIEW_STATUSES, PRODUCTION_STATUSES, getOfferState } from "@/lib/preview-offer";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [
    { title: "Preview Requests | ClickAdMedia Admin" },
    { name: "description", content: "Manage website preview requests." },
    { name: "robots", content: "noindex, nofollow" },
    { property: "og:title", content: "ClickAdMedia Admin" },
    { property: "og:description", content: "Manage website preview requests." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: AdminPage,
});

type Row = Awaited<ReturnType<typeof listPreviewRequests>>["rows"][number];

function AdminPage() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const list = useServerFn(listPreviewRequests);
  useEffect(() => { if (!loading && !user) navigate({ to: "/auth" }); }, [loading, user, navigate]);
  const q = useQuery({ queryKey: ["admin-previews"], queryFn: () => list(), enabled: !!user });

  if (loading || !user || q.isLoading) return <p className="p-16 text-center">Loading…</p>;
  if (q.error) return <p className="p-16 text-center">Couldn't load requests.</p>;
  if (!q.data?.isAdmin) return <p className="p-16 text-center">This page is for ClickAdMedia admins only.</p>;

  const rows = q.data.rows;
  return (
    <section className="px-4 md:px-6 py-12">
      <div className="max-w-[1280px] mx-auto">
        <h1 className="text-3xl font-extrabold mb-2">Preview requests</h1>
        <p className="text-[rgba(255,255,255,0.6)] mb-8">{rows.length} requests · {rows.filter((r) => r.purchased_at).length} purchased · {rows.filter((r) => r.growth_operator_interest).length} Growth Operator opportunities</p>
        <div className="space-y-4">{rows.map((r) => <RequestCard key={r.id} row={r} />)}</div>
        {rows.length === 0 && <p>No requests yet.</p>}
      </div>
    </section>
  );
}

const field = "w-full bg-[#0f1f38] border border-[rgba(255,255,255,0.15)] rounded-lg px-3 py-2 text-sm text-white";

function RequestCard({ row }: { row: Row }) {
  const qc = useQueryClient();
  const update = useServerFn(updatePreviewRequest);
  const [f, setF] = useState({
    status: row.status, production_status: row.production_status, preview_url: row.preview_url ?? "",
    regular_price_cad: row.regular_price_cad, offer_price_cad: row.offer_price_cad,
    growth_operator_interest: row.growth_operator_interest, admin_notes: row.admin_notes ?? "",
  });
  const m = useMutation({
    mutationFn: () => update({ data: { id: row.id, ...f } }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin-previews"] }),
  });
  const state = getOfferState(row);
  const link = typeof window !== "undefined" ? `${window.location.origin}/preview/${row.access_token}` : "";

  return (
    <details className="rounded-xl border border-[rgba(255,255,255,0.1)] p-4">
      <summary className="cursor-pointer grid grid-cols-[minmax(0,1fr)_auto] gap-3">
        <span className="min-w-0 truncate font-bold">{row.business_name} <span className="font-normal text-[rgba(255,255,255,0.6)]">· {row.industry} · {row.service_area ?? "—"}</span></span>
        <span className="shrink-0 text-sm">{row.status} · offer {state}{row.offer_expires_at ? ` (ends ${new Date(row.offer_expires_at).toLocaleString()})` : ""}</span>
      </summary>
      <div className="mt-4 grid md:grid-cols-2 gap-4 text-sm">
        <div className="space-y-1 text-[rgba(255,255,255,0.8)]">
          <p>{row.contact_name} · <a className="underline" href={`mailto:${row.email}`}>{row.email}</a> · {row.phone}</p>
          {row.existing_website && <p>Website: {row.existing_website}</p>}
          {row.design_preferences && <p>Preferences: {row.design_preferences}</p>}
          <p>Requested {new Date(row.created_at).toLocaleString()}{row.purchased_at ? ` · Purchased ${new Date(row.purchased_at).toLocaleString()}` : ""}</p>
          <p className="break-all">Private link: <a className="underline" href={link} target="_blank" rel="noreferrer">{link}</a></p>
        </div>
        <form className="grid grid-cols-2 gap-3" onSubmit={(e) => { e.preventDefault(); m.mutate(); }}>
          <label className="col-span-2">Preview website URL<input className={field} type="url" value={f.preview_url} onChange={(e) => setF({ ...f, preview_url: e.target.value })} placeholder="https://…" /></label>
          <label>Status<select className={field} value={f.status} onChange={(e) => setF({ ...f, status: e.target.value })}>{PREVIEW_STATUSES.map((s) => <option key={s}>{s}</option>)}</select></label>
          <label>Production<select className={field} value={f.production_status} onChange={(e) => setF({ ...f, production_status: e.target.value })}>{PRODUCTION_STATUSES.map((s) => <option key={s}>{s}</option>)}</select></label>
          <label>Regular price (CAD)<input className={field} type="number" min={1} value={f.regular_price_cad} onChange={(e) => setF({ ...f, regular_price_cad: Number(e.target.value) })} /></label>
          <label>Offer price (CAD)<input className={field} type="number" min={1} value={f.offer_price_cad} onChange={(e) => setF({ ...f, offer_price_cad: Number(e.target.value) })} /></label>
          <label className="col-span-2 flex items-center gap-2"><input type="checkbox" checked={f.growth_operator_interest} onChange={(e) => setF({ ...f, growth_operator_interest: e.target.checked })} />Growth Operator opportunity</label>
          <label className="col-span-2">Notes<textarea className={field} rows={2} value={f.admin_notes} onChange={(e) => setF({ ...f, admin_notes: e.target.value })} /></label>
          <p className="col-span-2 text-xs text-[rgba(255,255,255,0.55)]">Setting status to "ready" starts the 24-hour offer once. It never resets.</p>
          <button type="submit" disabled={m.isPending} className="btn-primary col-span-2">{m.isPending ? "Saving…" : "Save"}</button>
          {m.data && "error" in m.data && <p role="alert" className="col-span-2 text-red-400">{m.data.error}</p>}
        </form>
      </div>
    </details>
  );
}
