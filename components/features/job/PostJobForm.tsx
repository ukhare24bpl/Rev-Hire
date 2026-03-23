"use client";

import { Button } from "@/components/ui/button";
import { Controller, useForm } from "react-hook-form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,

} from "@/components/ui/card";

import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";

import { Input } from "@/components/ui/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupText,
  InputGroupTextarea,
} from "@/components/ui/input-group";

import { jobFormSchema, JobFormValues } from "@/lib/validators";
import { zodResolver } from "@hookform/resolvers/zod";
import { createJob } from "@/actions/jobActions";
import { toast } from "sonner";

export default function PostJobForm() {
  const form = useForm<JobFormValues>({
    resolver: zodResolver(jobFormSchema),
    defaultValues: {
      title: "",
      description: "",
      company: "",
      jobType: "Full-time",
      location: "",
      experienceLevel: "Senior",
      salary: "",
      applicationUrl: "",
    },
  });

  const {
    formState: { isSubmitting },
  }=form

async function onSubmit(data: JobFormValues) {
  try {
    const response = await createJob({
      ...data,

      // ✅ FIX: force string
      applicationUrl: data.applicationUrl ?? "",

      // ✅ optional but recommended
      salary: data.salary ?? "",
    });

    if (response.success) {
      toast.success("Your job has been posted successfully.");
      form.reset();
    } else {
      toast.error(
        response.error || "An unexpected error occurred. Please try again"
      );
    }
  } catch (error) {
    console.log(error);
  }
}

  return (
    <Card className="mb-8">
      <CardHeader>
        <CardTitle>Post a Job</CardTitle>
      </CardHeader>

      <CardContent>
        <form id="post-job-form" onSubmit={form.handleSubmit(onSubmit)}>
          <FieldGroup>

            <Controller
              name="title"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="job-title">Job Title</FieldLabel>

                  <Input
                    {...field}
                    id="job-title"
                    aria-invalid={fieldState.invalid}
                    placeholder="eg. Senior Frontend Engineer"
                  />

                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Controller
              name="company"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="company-name">Company Name</FieldLabel>

                  <Input
                    {...field}
                    id="company-name"
                    aria-invalid={fieldState.invalid}
                    placeholder="eg. TechCorp"
                  />

                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <div className="grid gap-6 md:grid-cols-2">
              <Controller
                name="jobType"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel>Job Type</FieldLabel>

                    <Select
                      value={field.value} // ✅ FIX
                      onValueChange={field.onChange}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select job type" />
                      </SelectTrigger>

                      <SelectContent>
                        <SelectItem value="Full-time">Full Time</SelectItem>
                        <SelectItem value="Part-time">Part Time</SelectItem>
                        <SelectItem value="Contract">Contract</SelectItem>
                        <SelectItem value="Internship">Internship</SelectItem>
                      </SelectContent>
                    </Select>

                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />

              <Controller
                name="experienceLevel"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel>Experience Level</FieldLabel>

                    <Select
                      value={field.value} // ✅ FIX
                      onValueChange={field.onChange}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select experience level" />
                      </SelectTrigger>

                      <SelectContent>
                        <SelectItem value="Entry-Level">Entry-Level</SelectItem>
<SelectItem value="Mid-Level">Mid-Level</SelectItem>
<SelectItem value="Senior">Senior</SelectItem>
<SelectItem value="Manager">Manager</SelectItem>
                      </SelectContent>
                    </Select>

                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <Controller
                name="location"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="location">Location</FieldLabel>

                    <Input
                      {...field}
                      id="location"
                      aria-invalid={fieldState.invalid}
                      placeholder="eg. Mumbai, India"
                    />

                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />

              <Controller
                name="salary"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="salary-range">
                      Salary Range (optional)
                    </FieldLabel>

                    <Input
                      {...field}
                      id="salary-range"
                      aria-invalid={fieldState.invalid}
                      placeholder="eg. $100k - $250k"
                    />

                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
            </div>

            <Controller
              name="description"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="job-description">Job Description</FieldLabel>

                  <InputGroup>
                    <InputGroupTextarea
                      {...field}
                      id="job-description"
                      rows={8}
                      className="min-h-24 resize-none"
                      aria-invalid={fieldState.invalid}
                    />

                    <InputGroupAddon align="block-end">
                      <InputGroupText>
                        {(field.value || "").length}/50
                      </InputGroupText>
                    </InputGroupAddon>
                  </InputGroup>

                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Controller
              name="applicationUrl"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="application-url">
                    Application Url (optional)
                  </FieldLabel>

                  <Input
                    {...field}
                    id="application-url" // ✅ FIX
                    aria-invalid={fieldState.invalid}
                    placeholder="eg. https://example.com/apply"
                  />

                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

          </FieldGroup>
        </form>
      </CardContent>

      <CardFooter>
        <Field orientation="horizontal">
          <Button type="button" variant="outline" onClick={() => form.reset()}>
            Reset
          </Button>
          <Button disabled={isSubmitting} type="submit" form="post-job-form"
          >
            {isSubmitting ? "Publishing...": "Publish Job"}
          </Button>
        </Field>
      </CardFooter>
    </Card>
  );
}