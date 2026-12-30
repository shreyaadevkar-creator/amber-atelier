import { ContactForm } from "@/components/marketing/ContactForm";

export default function ContactPage() {
  return (
    <div className="px-6 py-20">
      <div className="mx-auto max-w-2xl">
        <div className="mb-12 text-center">
          <div className="eyebrow mb-4">Reach the Atelier</div>
          <h1 className="font-display text-4xl font-semibold text-terra">Write to us</h1>
          <p className="mx-auto mt-4 max-w-lg text-base font-medium text-umber">
            For enrollment questions, partnerships, or anything else you would like to ask
            before beginning.
          </p>
        </div>

        <div className="mb-10 grid grid-cols-1 gap-6 text-center sm:grid-cols-2">
          <div>
            <div className="text-[12px] font-bold uppercase tracking-[0.2em] text-umber">Email</div>
            <div className="mt-1 break-all font-display text-xl font-semibold text-terra">
              amberglobal.beauty@gmail.com
            </div>
          </div>
          <div>
            <div className="text-[12px] font-bold uppercase tracking-[0.2em] text-umber">Location</div>
            <div className="mt-1 font-display text-xl font-semibold text-terra">India</div>
          </div>
        </div>

        <ContactForm />

        <div className="mt-12 border-t border-terra/20 pt-8 text-center text-base font-medium leading-relaxed text-ink">
          <p>Amber Global Private Limited</p>
          <p className="mt-2">Head Office: Shop No. 03, Bhoomi Avenue, Sector 35-I, Kharghar, Navi Mumbai 410210, India</p>
          <p className="mt-2">Office contact: +91 80974 26006</p>
          <p className="mt-4">Grievance Officer: Ms. Shreya Devkar</p>
          <p className="mt-2">Complaints: write to amberglobal.beauty@gmail.com</p>
          <p className="mt-1 text-umber">
            We acknowledge complaints within 48 hours and aim to resolve them within one month.
          </p>
        </div>
      </div>
    </div>
  );
}
