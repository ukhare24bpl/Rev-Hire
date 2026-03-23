
import Hero from "@/components/features/homepage/Hero";
import Container from "@/components/ui/Container";
import JobFeed from "@/components/features/homepage/JobFeed";
export default async function Home() {

  return (
    <div className="">
      <Hero />
      <section>
        <Container>
          <div className="mb-6">
            <h2 className="text-2xl font-semibold">Latest Opportunity</h2>
          </div>
          <JobFeed />
        </Container>
      </section>
    </div>
  );
}
