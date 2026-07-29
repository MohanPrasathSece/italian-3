export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen pt-32 pb-24">
      <div className="mx-auto max-w-4xl px-6 prose prose-invert prose-headings:text-foreground prose-a:text-primary">
        <h1 className="text-4xl md:text-5xl font-bold mb-8">Privacy Policy</h1>
        <p className="text-muted-foreground mb-12">Last Updated: {new Date().toLocaleDateString()}</p>

        <p>
          At VertexIQ, we take your privacy seriously. This Privacy Policy describes how we collect, use, and protect your information when you use our website and services.
        </p>

        <h2 className="text-2xl font-bold mt-12 mb-4">1. Information Collection</h2>
        <p>
          We collect information that you provide directly to us when you fill out forms, register for an account, or contact us. This includes your name, email address, phone number, and country of residence.
        </p>

        <h2 className="text-2xl font-bold mt-12 mb-4">2. Data Usage</h2>
        <p>
          We use the information we collect to provide, maintain, and improve our services, to communicate with you, and to personalize your experience. We may use your email to send important account updates or marketing materials, which you can opt out of.
        </p>

        <h2 className="text-2xl font-bold mt-12 mb-4">3. CRM Processing</h2>
        <p>
          When you submit a contact form or sign up for an account, your details (including phone number and email) are securely transmitted to our Customer Relationship Management (CRM) system to verify lead validity and prevent duplicate accounts. This ensures the integrity of our platform.
        </p>

        <h2 className="text-2xl font-bold mt-12 mb-4">4. Cookies and Tracking</h2>
        <p>
          We use cookies and similar tracking technologies to track activity on our service and hold certain information. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent.
        </p>

        <h2 className="text-2xl font-bold mt-12 mb-4">5. Security</h2>
        <p>
          We implement a variety of security measures, including military-grade encryption and secure private blob storage, to maintain the safety of your personal information. However, no method of transmission over the Internet is 100% secure.
        </p>

        <h2 className="text-2xl font-bold mt-12 mb-4">6. Data Retention</h2>
        <p>
          We will retain your personal information only for as long as is necessary for the purposes set out in this Privacy Policy, and to the extent necessary to comply with our legal obligations.
        </p>

        <h2 className="text-2xl font-bold mt-12 mb-4">7. User Rights</h2>
        <p>
          Depending on your location, you may have rights under data protection laws, including the right to access, correct, or delete your personal data. Please contact us to exercise these rights.
        </p>

        <h2 className="text-2xl font-bold mt-12 mb-4">8. Marketing and Third Parties</h2>
        <p>
          We do not sell your personal information to third parties. We may share information with trusted third parties who assist us in operating our website, conducting our business, or servicing you, so long as those parties agree to keep this information confidential.
        </p>

        <h2 className="text-2xl font-bold mt-12 mb-4">9. International Transfers</h2>
        <p>
          Your information, including Personal Data, may be transferred to — and maintained on — computers located outside of your state, province, country, or other governmental jurisdiction where the data protection laws may differ.
        </p>

        <h2 className="text-2xl font-bold mt-12 mb-4">10. Contact Us</h2>
        <p>
          If you have any questions about this Privacy Policy, please contact us at privacy@vertexiq.com.
        </p>
      </div>
    </div>
  );
}
