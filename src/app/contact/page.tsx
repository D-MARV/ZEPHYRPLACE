import { InquiryForm } from "@/components/InquiryForm";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { pageMetadata } from "@/config/metadata";
import { site } from "@/config/site";

export const metadata = pageMetadata({
  path: "/contact",
  title: "Contact & inquiries",
  description:
    "Contact ZephyrPlace about furnished stays, event access, annual tenancy and commercial property in Bodija, Ibadan. Check availability and terms directly.",
});

const faqs = [
  ["How do I check availability?", "Send us an inquiry with the space and dates you have in mind. Our team will confirm the latest availability and details."],
  ["How do I confirm booking terms?", "Terms vary by space and arrangement. Get in touch directly and we’ll share the relevant details."],
  ["Can I arrange a viewing?", "Private viewings are not offered. Contact us for current availability and the property information available before you decide."],
  ["Where is ZephyrPlace?", "Our spaces are in Bodija, Ibadan. Contact us for the relevant arrival details. We do not publish a map on this site."],
];

export default function ContactPage() {
  return (
    <div className="inner-page contact-page">
      <section className="page-hero page-shell">
        <div className="breadcrumb"><span>HOME</span><i>/</i><span>CONTACT</span></div>
        <div className="page-hero-grid">
          <div><span className="eyebrow">WE’RE HERE TO HELP</span><h1>Let’s start<br /><em>a conversation.</em></h1></div>
          <p>Tell us what you’re looking for — a place to stay, somewhere to gather or a space for the long term.</p>
        </div>
      </section>
      <section className="contact-layout page-shell">
        <div className="contact-form-panel">
          <span className="eyebrow">SEND AN INQUIRY</span>
          <h2>A few details<br /><em>to get us started.</em></h2>
          <InquiryForm />
        </div>
        <aside className="contact-sidebar">
          <div className="contact-direct">
            <span className="eyebrow">PREFER A DIRECT HELLO?</span>
            <h3>We’re just<br /><em>a message away.</em></h3>
            <WhatsAppLink message="Hello ZephyrPlace, I would like to enquire about your spaces." />
            <a className="contact-phone" href={`tel:${site.displayPhone.replace(/\s/g, "")}`}><span>CALL US</span>{site.displayPhone}</a>
          </div>
          <div className="faq-list">
            <span className="eyebrow">A FEW QUICK ANSWERS</span>
            <h3>Good to know.</h3>
            {faqs.map(([question, answer]) => (
              <details key={question}>
                <summary>{question}<span aria-hidden="true">+</span></summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </aside>
      </section>
    </div>
  );
}
