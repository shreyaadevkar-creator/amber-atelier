export default function PrivacyPage() {
  return (
    <div className="px-6 py-20">
      <div className="mx-auto max-w-2xl">
        <div className="eyebrow mb-4">Legal</div>
        <h1 className="mb-2 font-display text-4xl font-semibold text-terra">Privacy Policy</h1>
        <p className="mb-10 text-sm font-medium text-umber">Last updated: 30 December 2026</p>

        <div className="flex flex-col gap-8 text-base font-medium leading-relaxed text-ink">
          <section>
            <h2 className="mb-2 font-display text-xl font-semibold text-terra">Who we are</h2>
            <p className="mb-3">
              Amber Global Private Limited, Shop No. 03, Bhoomi Avenue, Sector 35-I, Kharghar, Navi Mumbai 410210, India, runs this site and is responsible for your personal data.
            </p>
          </section>

          <section>
            <h2 className="mb-2 font-display text-xl font-semibold text-terra">What we collect</h2>
            <p className="mb-3">
              Your name, email address and password (stored only in hashed form); your enrolments and fees paid; your progress, quiz and exam scores, portfolio submissions and certificates; and anything you send through our contact form.
            </p>
          </section>

          <section>
            <h2 className="mb-2 font-display text-xl font-semibold text-terra">How we use it</h2>
            <p className="mb-3">
              To run your account, give you course access, track progress, issue certificates, answer you and meet legal obligations. We do not sell your data.
            </p>
          </section>

          <section>
            <h2 className="mb-2 font-display text-xl font-semibold text-terra">Who processes it</h2>
            <p className="mb-3">
              Our hosting and database providers process data for us, and may do so outside India. We may disclose data when the law requires it.
            </p>
          </section>

          <section>
            <h2 className="mb-2 font-display text-xl font-semibold text-terra">Payments</h2>
            <p className="mb-3">
              This website does not collect card details. Fees are paid separately, through the method we send you, and the payment provider handles your payment details under its own policy.
            </p>
          </section>

          <section>
            <h2 className="mb-2 font-display text-xl font-semibold text-terra">Cookies</h2>
            <p className="mb-3">
              We use one essential cookie to keep you signed in. We do not use advertising or tracking cookies.
            </p>
          </section>

          <section>
            <h2 className="mb-2 font-display text-xl font-semibold text-terra">How long we keep it</h2>
            <p className="mb-3">
              We keep account and course records while your account is open and for as long afterwards as certification, accounting or the law require.
            </p>
          </section>

          <section>
            <h2 className="mb-2 font-display text-xl font-semibold text-terra">Your choices and rights</h2>
            <p className="mb-3">
              You may ask to see, correct or delete your data, withdraw consent or raise a complaint through the <a href="/contact" className="text-terra underline">contact page</a>. Some records may have to be kept by law.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
