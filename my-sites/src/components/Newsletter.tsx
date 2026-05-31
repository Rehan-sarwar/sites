'use client';

import { useState, FormEvent } from 'react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus('error');
      setMessage('Please enter a valid email address.');
      return;
    }

    // Simulate subscription
    setStatus('success');
    setMessage('Thank you for subscribing! Check your inbox for a confirmation.');
    setEmail('');

    // Uncomment to integrate with an API:
    // try {
    //   const response = await fetch('/api/subscribe', {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify({ email }),
    //   });
    //   if (response.ok) {
    //     setStatus('success');
    //     setMessage('Thank you for subscribing!');
    //     setEmail('');
    //   } else {
    //     throw new Error('Subscription failed');
    //   }
    // } catch {
    //   setStatus('error');
    //   setMessage('Something went wrong. Please try again later.');
    // }
  };

  return (
    <section className="py-12 sm:py-16 bg-blue-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Stay in the Loop
          </h2>
          <p className="text-lg text-blue-100 mb-8">
            Subscribe to our newsletter and get the latest dog care tips, breed
            guides, and exclusive content delivered straight to your inbox.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setStatus('idle');
              }}
              placeholder="Enter your email"
              className="flex-1 px-5 py-3 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-300"
              aria-label="Email address"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-yellow-300 text-blue-800 font-semibold rounded-lg hover:bg-yellow-400 transition-colors duration-200 whitespace-nowrap"
            >
              Subscribe
            </button>
          </form>

          {status === 'success' && (
            <p className="mt-4 text-green-200 font-medium">{message}</p>
          )}
          {status === 'error' && (
            <p className="mt-4 text-red-300 font-medium">{message}</p>
          )}

          <p className="mt-4 text-sm text-blue-200">
            No spam. Unsubscribe anytime. We respect your privacy.
          </p>
        </div>
      </div>
    </section>
  );
}