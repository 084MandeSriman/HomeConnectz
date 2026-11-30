import { Link } from 'react-router-dom';
import LegalPage from '../components/LegalPage.jsx';

export default function PrivacyPolicy() {
  return (
    <LegalPage
      title="Privacy Policy"
      path="/privacy-policy"
      intro="This draft describes the information involved in a HomeConnectz enquiry and identifies the data practices that need to be confirmed."
    >
      <section>
        <h2>Who handles your information</h2>
        <p>[Confirm the responsible legal entity, business address and privacy contact.]</p>
      </section>
      <section>
        <h2>Information you provide</h2>
        <p>When you submit an enquiry, the form may ask for your name, contact details and information about the project or service you are interested in. Please avoid including sensitive information in your message.</p>
      </section>
      <section>
        <h2>Enquiry follow-up and sharing</h2>
        <p>The enquiry form describes follow-up by phone, WhatsApp, SMS or email, including arranging a site visit. It also describes sharing enquiry details with the developer of the project you ask about.</p>
        <p>[Verify actual data flows, recipients, purposes, applicable legal bases and any transfers before finalising this wording.]</p>
      </section>
      <section>
        <h2>Cookies and site technology</h2>
        <p>[Confirm which cookies, analytics tools and hosting logs the live website uses. Describe their purposes and any available choices.]</p>
      </section>
      <section>
        <h2>Retention and security</h2>
        <p>[Confirm actual retention periods or criteria and describe the safeguards in use.]</p>
      </section>
      <section>
        <h2>Privacy requests and questions</h2>
        <p>[Confirm applicable privacy rights, how to submit a request and the contact for privacy complaints.]</p>
        <p>For general enquiries, use the <Link to="/contact">Contact page</Link>. For information about website use, see the draft <Link to="/terms">Terms & Conditions</Link>.</p>
      </section>
    </LegalPage>
  );
}
