export const dynamic = 'force-dynamic';

import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { formatInr } from "@/lib/format";

export default async function PricingPage() {
  const courses = await prisma.course.findMany({
    where: { isPublished: true },
    orderBy: { order: "asc" },
    include: { _count: { select: { modules: true } } },
  });

  return (
    <div className="px-6 py-20">
      <div className="mx-auto max-w-3xl">
        <div className="mb-12 text-center">
          <div className="eyebrow mb-4">The Atelier</div>
          <h1 className="font-display text-4xl font-semibold text-terra">Pricing</h1>
          <p className="mx-auto mt-4 max-w-xl text-base font-medium text-umber">
            One fee per course, in Indian rupees. No subscription.
          </p>
        </div>

        <ul className="mb-10 border-t border-terra/20">
          {courses.map((course) => (
            <li key={course.id} className="flex items-center justify-between gap-4 border-b border-terra/20 py-4">
              <div>
                <Link href={`/courses/${course.slug}`} className="font-display text-xl text-terra hover:text-vetiver">
                  {course.title}
                </Link>
                <div className="text-sm text-umber">{course._count.modules} modules</div>
              </div>
              <div className="font-display text-xl text-terra">{formatInr(course.priceInPaise)}</div>
            </li>
          ))}
        </ul>

        <div className="border border-terra/20 bg-terra/10 p-6 text-base font-medium leading-relaxed text-ink">
          Each course includes online lessons, module quizzes, a final examination, portfolio review and a
          certificate when you meet the requirements, with 12 months of access. To enrol,{" "}
          <Link href="/contact" className="text-terra underline">contact us</Link>. See our{" "}
          <Link href="/refunds" className="text-terra underline">refund policy</Link>.
        </div>
      </div>
    </div>
  );
}
