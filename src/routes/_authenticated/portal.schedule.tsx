import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Download } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { downloadTimetable } from "@/lib/timetable";

export const Route = createFileRoute("/_authenticated/portal/schedule")({
  head: () => ({ meta: [
    { title: "Class Timetable | A-TECH" },
    { name: "description", content: "View the A-TECH class schedule and course sessions." },
    { property: "og:title", content: "Class Timetable | A-TECH" },
    { property: "og:description", content: "View the A-TECH class schedule and course sessions." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: SchedulePage,
});

function SchedulePage() {
  const { data } = useQuery({
    queryKey: ["schedules"],
    queryFn: async () => {
      const [schedules, courses] = await Promise.all([
        supabase.from("schedules").select("*").order("day_label"),
        supabase.from("courses").select("code, name, duration, sort_order").eq("active", true).is("deleted_at", null).order("sort_order"),
      ]);
      const open = courses.data ?? [];
      const sessions = schedules.data ?? [];
      // One line per real class; open courses without a published slot are listed as "To be announced".
      const rows = open.flatMap((c) => {
        const mine = sessions.filter((s) => s.course_code === c.code);
        if (mine.length === 0) return [{ id: `tba-${c.code}`, course: c.name, title: c.duration ? `Duration: ${c.duration}` : "", day: "To be announced", time: "To be announced", venue: "" }];
        return mine.map((s) => ({ id: s.id, course: c.name, title: s.title ?? "", day: s.day_label ?? "", time: s.time_label ?? "", venue: s.venue ?? "" }));
      });
      return { rows };
    },
  });

  const rows = data?.rows ?? [];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
      <div>
        <h1 className="text-2xl font-bold">Class timetable</h1>
        <p className="text-sm text-muted-foreground">
          Published by the A-TECH administration. Check back for changes.
        </p>
      </div>
        <Button
          onClick={async () => {
            try {
              await downloadTimetable(rows);
            } catch { toast.error("Could not download timetable"); }
          }}
        ><Download />Download timetable PDF</Button>
      </div>
      <div className="card-elevated overflow-x-auto p-0">
        <table className="w-full text-sm">
          <thead className="bg-muted/60 text-left text-xs uppercase tracking-wider text-muted-foreground">
            <tr>
              <th className="p-3">Course</th>
              <th className="p-3">Class</th>
              <th className="p-3">Day</th>
              <th className="p-3">Time</th>
              <th className="p-3">Venue</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((s) => (
              <tr key={s.id} className="border-t">
                <td className="p-3 font-medium">{s.course}</td>
                <td className="p-3">{s.title}</td>
                <td className="p-3">{s.day}</td>
                <td className="p-3">{s.time}</td>
                <td className="p-3 text-muted-foreground">{s.venue}</td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td className="p-6 text-center text-muted-foreground" colSpan={5}>
                  No courses are currently open.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
