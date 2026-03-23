import { Job } from "@/lib/schema";
import { Briefcase, ExternalLink, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
interface JobDetailsHeaderProps {
  job: Job | null;
}

export default function JobDetailsHeader({ job }: JobDetailsHeaderProps) {
  return (
    <div className="border-b bg-muted/30 py-16">
        <div className="flex justify-between">
  <div className="mx-auto max-w-5xl px-4 space-y-6">

    {/* TITLE */}
    <div>
      <h1 className="text-4xl lg:text-5xl font-bold tracking-tight mb-2">
        {job?.title}
      </h1>
      <p className="text-lg text-muted-foreground">
        {job?.company}
      </p>
    </div>

    {/* LINE 1 → Location + JobType + Salary */}
    <div className="flex flex-wrap items-center gap-6 text-muted-foreground">
      <div className="flex items-center gap-2">
        <MapPin className="h-5 w-5" />
        <span>{job?.location}</span>
      </div>

      <div className="flex items-center gap-2">
        <Briefcase className="h-5 w-5" />
        <span>{job?.jobType}</span>
      </div>

      {job?.salary && (
        <span className="font-semibold text-foreground">
          {job.salary}
        </span>
      )}
    </div>

    {/* LINE 2 → Level (left) + Date (right) */}
    <div className="flex items-center justify-between w-full">
      <Badge variant="secondary" className="font-normal">
        {job?.experienceLevel}
      </Badge>

      <span className="text-sm text-muted-foreground">
        {job &&
          new Date(job.postedAt).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          })}
      </span>
    </div>

  </div>
  <Button asChild>
    <Link href={job?.applicationUrl || ""}>Apply Now
    <ExternalLink className="h-4 w-4"/>
    </Link>
  </Button>
</div>
</div>
  );
}