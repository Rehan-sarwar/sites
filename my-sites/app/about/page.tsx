import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn more about DogBlog - your trusted source for everything dog-related.',
  openGraph: {
    title: 'About Us | DogBlog',
    description: 'Learn more about DogBlog - your trusted source for everything dog-related.',
  },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 sm:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">About DogBlog</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Your trusted source for everything dog-related. We help dog owners provide the best care for their furry friends.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8 sm:p-10 space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h2>
            <p className="text-gray-600 leading-relaxed">
              At DogBlog, we are passionate about helping dog owners give their pets the happiest, healthiest lives possible. 
              We believe every dog deserves expert care, love, and understanding — and every owner deserves access to 
              reliable, up-to-date information.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">What We Cover</h2>
            <div className="grid sm:grid-cols-2 gap-6">
              {[
                { title: '🐕 Dog Breeds', desc: 'In-depth guides on different breeds, their temperaments, and care requirements.' },
                { title: '🦮 Dog Training', desc: 'Expert training tips from basic obedience to advanced behavior correction.' },
                { title: '🏥 Dog Health', desc: 'Comprehensive health information, preventive care, and wellness advice.' },
                { title: '🍖 Dog Food', desc: 'Nutrition guides, diet recommendations, and food reviews for every life stage.' },
              ].map((item) => (
                <div key={item.title} className="bg-gray-50 rounded-xl p-5">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Story</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              DogBlog was founded by a team of dog enthusiasts, veterinarians, and professional trainers who recognized 
              the need for a single, trustworthy source of dog care information. What started as a small blog has grown 
              into a comprehensive resource visited by thousands of dog owners every month.
            </p>
            <p className="text-gray-600 leading-relaxed">
              We work closely with veterinarians, certified trainers, and nutritionists to ensure every article meets 
              the highest standards of accuracy and usefulness. Our content is regularly reviewed and updated to reflect 
              the latest research and best practices in dog care.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Team</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { name: 'Dr. Sarah Johnson', role: 'Veterinarian & Chief Editor', emoji: '👩‍⚕️' },
                { name: 'Mark Williams', role: 'Professional Dog Trainer', emoji: '🦮' },
                { name: 'Emily Chen', role: 'Pet Nutritionist', emoji: '🥗' },
              ].map((member) => (
                <div key={member.name} className="text-center bg-gray-50 rounded-xl p-5">
                  <div className="text-4xl mb-3">{member.emoji}</div>
                  <h3 className="font-semibold text-gray-900">{member.name}</h3>
                  <p className="text-sm text-gray-500">{member.role}</p>
                </div>
              ))}
            </div>
          </section>

          <div className="text-center pt-4 border-t border-gray-100">
            <p className="text-gray-600 mb-4">Have questions or want to contribute?</p>
            <Link
              href="/contact"
              className="inline-flex items-center px-6 py-3 bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-600 transition-colors duration-200"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}