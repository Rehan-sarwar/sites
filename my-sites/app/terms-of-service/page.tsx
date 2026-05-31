import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'DogBlog Terms of Service - Please read these terms carefully before using our website.',
  openGraph: {
    title: 'Terms of Service | DogBlog',
    description: 'Please read these terms carefully before using our website.',
  },
};

export default function TermsOfServicePage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 sm:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Terms of Service</h1>
          <p className="text-gray-500">Last updated: January 1, 2026</p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8 sm:p-10 space-y-6 text-gray-600 leading-relaxed">
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">1. Acceptance of Terms</h2>
            <p>
              By accessing and using DogBlog (the "Website"), you agree to be bound by these Terms of Service. 
              If you do not agree with any part of these terms, you should not use our website.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">2. Use of Content</h2>
            <p>
              All content on DogBlog, including articles, images, graphics, and other materials, is for informational 
              purposes only. You may not reproduce, distribute, or create derivative works without our express written 
              permission. The information provided on this website is not a substitute for professional veterinary advice.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">3. User Responsibilities</h2>
            <p>As a user of DogBlog, you agree to:</p>
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>Provide accurate information when using contact forms or subscribing to newsletters</li>
              <li>Not engage in any activity that disrupts or interferes with the website's functionality</li>
              <li>Not attempt to gain unauthorized access to any part of the website</li>
              <li>Not use the website for any illegal or unauthorized purpose</li>
              <li>Not post or transmit any harmful, offensive, or misleading content</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">4. Intellectual Property</h2>
            <p>
              All intellectual property rights in the content and materials on DogBlog are owned by or licensed to us. 
              This includes, but is not limited to, text, graphics, logos, images, and software. Unauthorized use of 
              our intellectual property may result in legal action.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">5. Disclaimer</h2>
            <p>
              The content on DogBlog is provided "as is" without any representations or warranties, express or implied. 
              We make no representations or warranties regarding the accuracy, completeness, or suitability of the 
              information on our website. Always consult with a qualified veterinarian for professional advice 
              regarding your pet's health.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">6. Limitation of Liability</h2>
            <p>
              DogBlog and its owners, contributors, and affiliates shall not be liable for any damages arising from 
              the use or inability to use our website, including but not limited to direct, indirect, incidental, 
              punitive, and consequential damages.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">7. External Links</h2>
            <p>
              Our website may contain links to third-party websites. We are not responsible for the content, privacy 
              policies, or practices of these external sites. Clicking on third-party links is at your own risk.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">8. Changes to Terms</h2>
            <p>
              We reserve the right to modify these Terms of Service at any time. Changes will be effective immediately 
              upon posting. We encourage you to review these terms periodically. Continued use of the website after 
              changes constitutes acceptance of the new terms.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">9. Contact Information</h2>
            <p>
              For questions about these Terms of Service, please contact us at{' '}
              <a href="mailto:legal@dogblog.com" className="text-blue-500 hover:underline">legal@dogblog.com</a>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}