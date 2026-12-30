export default function RefundsPage() {
  return (
    <div className="px-6 py-20">
      <div className="mx-auto max-w-2xl">
        <div className="eyebrow mb-4">Legal</div>
        <h1 className="mb-2 font-display text-4xl font-semibold text-terra">Refunds and Cancellation</h1>
        <p className="mb-10 text-sm font-medium text-umber">Last updated: 30 December 2026</p>

        <div className="flex flex-col gap-8 text-base font-medium leading-relaxed text-ink">
          <section>
            <h2 className="mb-2 font-display text-xl font-semibold text-terra">No refunds</h2>
            <p className="mb-3">
              Course fees are non-refundable, except in the two cases below. Please read the course details before you pay.
            </p>
          </section>

          <section>
            <h2 className="mb-2 font-display text-xl font-semibold text-terra">The two exceptions</h2>
            <p className="mb-3">
              If you are charged twice for the same course, we refund the extra payment. If we receive your payment but cannot give you access to the course, we refund it in full.
            </p>
            <p className="mb-3">
              Approved refunds go back to the original payment method within 7 working days of approval.
            </p>
          </section>

          <section>
            <h2 className="mb-2 font-display text-xl font-semibold text-terra">Cancellation</h2>
            <p className="mb-3">
              A paid enrolment cannot be cancelled, exchanged or transferred to another person or course.
            </p>
          </section>

          <section>
            <h2 className="mb-2 font-display text-xl font-semibold text-terra">Questions</h2>
            <p className="mb-3">
              Write to amberglobal.beauty@gmail.com.
            </p>
          </section>

          <section>
            <h2 className="mb-2 font-display text-xl font-semibold text-terra">Delivery</h2>
            <p className="mb-3">
              Our courses are online. Nothing is shipped.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
