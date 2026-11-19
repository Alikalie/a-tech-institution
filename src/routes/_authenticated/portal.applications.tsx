import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { usePortal } from "@/hooks/usePortal";
import { downloadIdCard, type IdCard } from "@/lib/idcard";
import {
  downloadAcceptancePDF,
  downloadApplicationDoc,
  downloadApplicationPDF,
  formatDate,
  loadLetterSettings,
  statusTone,
  type ApplicationRecord,
  type Course,
} from "@/lib/atech";

export const Route = createFileRoute("/_authenticated/portal/applications")({
  head: () => ({ meta: [
    { title: "My Applications & Documents | A-TECH" },
    { name: "description", content: "Access your A-TECH application forms, acceptance letters and student ID card." },
    { property: "og:title", content: "My Applications & Documents | A-TECH" },
    { property: "og:description", content: "Access your A-TECH application forms, acceptance letters and student ID card." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: ApplicationsPage,
});

function ApplicationsPage() {
  const { data: portal } = usePortal();
  const { data } = useQuery({
    queryKey: ["my-applications", portal?.userId],
    enabled: Boolean(portal?.userId),
    queryFn: async () => {
      const [apps, courses, documents] = await Promise.all([
        supabase
          .from("applications")
          .select("*")
          .eq("user_id", portal!.userId)
          .order("submitted_at", { ascending: false }),
        supabase.from("courses").select("*").order("sort_order"),
        supabase
          .from("application_documents")
          .select("id, application_id, doc_type, file_name, storage_path, uploaded_at")
          .eq("user_id", portal!.userId)
          .order("uploaded_at"),
      ]);
      const photos: Record<string, string> = {};
      await Promise.all(
        (documents.data ?? []).filter((d) => d.doc_type === "Passport photograph").map(async (item) => {
          if (!item.application_id) return;
          const signed = await supabase.storage
            .from("application-documents")
            .createSignedUrl(item.storage_path, 300);
          if (signed.data?.signedUrl) photos[item.application_id] = signed.data.signedUrl;
        }),
      );
      const card = await supabase.from("id_cards").select("*").eq("user_id", portal!.userId).maybeSingle();
      return { card: (card.data ?? null) as IdCard | null, apps: (apps.data ?? []) as ApplicationRecord[], files: documents.data ?? [], certificates: (await supabase.from("certificates").select("application_id").eq("user_id", portal!.userId).eq("status", "issued")).data ?? [], courses: (courses.data ?? []) as Course[], photos };
    },
  });

  const apps = data?.apps ?? [];

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold">My applications & documents</h1>
        <p className="text-sm text-muted-foreground">
          Download your application form or acceptance letter at any time.
        </p>
      </div>

      {data?.card && (
        <div className="card-elevated flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <h2 className="text-lg font-semibold">My student ID card</h2>
            <p className="text-xs text-muted-foreground">{data.card.student_id} · valid until {formatDate(data.card.valid_until)}</p>
          </div>
          <Button size="sm" onClick={() => downloadIdCard(data.card!)}>Download / print ID card</Button>
        </div>
      )}

      {apps.length === 0 && (
        <div className="card-elevated p-6">
          <p className="text-sm text-muted-foreground">You have not submitted an application yet.</p>
          <Button asChild className="mt-3">
            <Link to="/portal/apply">Start an application</Link>
          </Button>
        </div>
      )}

      {apps.map((app) => {
        const course = data!.courses.find((c) => c.code === app.course_code);
        return (
          <article key={app.id} className="card-elevated p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="text-lg font-semibold">{course?.name ?? app.course_code}</h2>
                <p className="text-xs text-muted-foreground">
                  Ref {app.reference} · submitted {formatDate(app.submitted_at)}
                </p>
              </div>
              <span className={`text-sm font-semibold ${statusTone(app.status)}`}>
                {app.status.toUpperCase()}
              </span>
            </div>
            {app.student_id && (
              <p className="mt-2 text-sm">
                A-TECH Student ID: <span className="font-semibold">{app.student_id}</span>
              </p>
            )}
            <div className="mt-4">
              <h3 className="text-sm font-semibold">Uploaded documents</h3>
              {(data?.files ?? []).filter((f) => f.application_id === app.id).length === 0 ? (
                <p className="text-xs text-muted-foreground">No documents on file.</p>
              ) : (
                <ul className="mt-2 divide-y rounded-md border">
                  {data!.files.filter((f) => f.application_id === app.id).map((f) => (
                    <li key={f.id} className="flex flex-wrap items-center justify-between gap-2 p-2 text-sm">
                      <span className="min-w-0 break-words"><span className="font-medium">{f.doc_type}</span> · <span className="text-muted-foreground">{f.file_name}</span></span>
                      <Button size="sm" variant="ghost" onClick={async () => {
                        const w = window.open("", "_blank");
                        const signed = await supabase.storage.from("application-documents").createSignedUrl(f.storage_path, 300);
                        if (signed.data?.signedUrl && w) w.location.href = signed.data.signedUrl;
                        else { w?.close(); toast.error("Could not open document"); }
                      }}>Open</Button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <Button size="sm" onClick={() => downloadApplicationPDF(app, course?.name ?? app.course_code, data?.photos[app.id])}>
                Download application PDF
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => downloadApplicationDoc(app, course?.name ?? app.course_code, data?.photos[app.id])}
              >
                Download Word (.doc)
              </Button>
              {app.status === "accepted" && course && (
                <Button size="sm" variant="secondary" onClick={async () => downloadAcceptancePDF(app, course, await loadLetterSettings())}>
                  Download acceptance letter
                </Button>
              )}
              {data?.certificates.some((c) => c.application_id === app.id) && (
                <Button size="sm" variant="secondary" asChild><Link to="/portal/certificates">View certificate</Link></Button>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
}
