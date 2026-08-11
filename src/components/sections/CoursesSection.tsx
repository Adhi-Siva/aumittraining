import { SectionHeading } from "@/components/SectionHeading";
import { CourseCard } from "@/components/CourseCard";
import { courses } from "@/data/courses";

export function CoursesSection() {
  return (
    <section id="courses" className="bg-navy-gradient relative py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Courses"
          title="Skills That Build"
          highlight="Careers"
          subtitle="Live online, project-driven programs across programming, cloud, testing, design, data, marketing and workplace business skills."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {courses.map((course, index) => (
            <CourseCard key={course.slug} course={course} delay={index * 50} />
          ))}
        </div>
      </div>
    </section>
  );
}
