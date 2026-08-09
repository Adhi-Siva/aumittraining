import { SectionHeading } from "@/components/SectionHeading";
import { CourseCard } from "@/components/CourseCard";
import { CourseIcon } from "@/components/CourseIcon";
import { Reveal } from "@/components/Reveal";
import { courses, professionalCourses } from "@/data/courses";


export function CoursesSection() {
  return (
    <>
      <section id="courses" className="bg-navy-gradient relative py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Courses"
            title="Skills That Build"
            highlight="Careers"
            subtitle="Live online, project-driven programs across programming, cloud, testing, design, data and marketing."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {courses.map((course, index) => (
              <CourseCard key={course.slug} course={course} delay={index * 50} />
            ))}
          </div>
        </div>
      </section>

      <section id="professional-courses" className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Additional"
            title="Additional Professional"
            highlight="Courses"
            subtitle="Workplace-ready computer and business skills that complement any technology career."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {professionalCourses.map((course, index) => (
              <Reveal key={course.name} delay={index * 60} className="h-full">
                <article className="glass-card flex h-full flex-col items-center rounded-2xl p-6 text-center">
                  <span className="grid size-14 place-items-center rounded-xl border border-primary/30 bg-primary/10 font-display text-lg font-bold text-primary">
                    {course.icon}
                  </span>
                  <h3 className="mt-5 font-display text-lg font-bold text-primary">{course.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {course.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
