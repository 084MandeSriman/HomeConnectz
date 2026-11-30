import { Link } from 'react-router-dom';
import LegalPage from '../components/LegalPage.jsx';

export default function Terms() {
  return (
    <LegalPage
      title="Terms & Conditions"
      path="/terms"
      intro="These draft terms cover use of the HomeConnectz website, including browsing project listings and sending enquiries."
    >
      <section>
        <h2>Website operator</h2>
        <p>[Confirm the website operator’s registered legal name, business address and contact details.]</p>
      </section>
      <section>
        <h2>Project and service information</h2>
        <p>Before making a decision about a project or service, confirm current details such as pricing, availability, specifications and approvals with the relevant developer or provider.</p>
        <p>[Confirm HomeConnectz’s role in enquiries, site visits and any subsequent transaction. Insert approved wording for any terms that apply.]</p>
      </section>
      <section>
        <h2>Using the website</h2>
        <p>Use accurate contact information when submitting an enquiry. Use the website lawfully and respect the rights of others when accessing or sharing site material.</p>
        <p>[Review acceptable-use wording and confirm ownership and permitted use of site content and third-party materials.]</p>
      </section>
      <section>
        <h2>Third-party websites</h2>
        <p>Some links take you to websites or services run by other organisations. Review their terms and privacy notices before sharing information or making a transaction.</p>
      </section>
      <section>
        <h2>Legal terms and questions</h2>
        <p>[Insert any approved provisions on applicable law, disputes and liability after legal review.]</p>
        <p>For general enquiries, use the <Link to="/contact">Contact page</Link>. For information about personal data, see the draft <Link to="/privacy-policy">Privacy Policy</Link>.</p>
      </section>
    </LegalPage>
  );
}
