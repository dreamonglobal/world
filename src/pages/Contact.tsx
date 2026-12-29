import React, { useState } from 'react';
import { Send, Mail } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { campaigns } from '../campaigns';
import emailjs from 'emailjs-com';

export const Contact = () => {
  const [params] = useSearchParams();
  const topic = params.get('topic');
  const campaign = campaigns.find((item) => item.slug === topic);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: topic === 'missions' ? 'Future mission trips' : (campaign?.title ?? ''),
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === 'sending') return;
    setStatus('sending');
    try {
      await emailjs.send(
        'service_vean38o',
        'template_dwruslz',
        {
          from_name: formData.name,
          from_email: formData.email,
          subject: formData.subject,
          message: formData.message,
        },
        'ELu74JndWaqVnb15i',
      );
      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch {
      setStatus('error');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setStatus('idle');
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="page wrap">
      <div className="mx-auto">
        <div className="max-w-2xl mx-auto">
          <h1 className="page-title mb-5">Contact Us</h1>
          <p className="intro">
            Have questions about our initiatives or want to get involved? We'd love to hear from you.
          </p>

          <form onSubmit={handleSubmit}>
            <fieldset disabled={status === 'sending'} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  autoComplete="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="field"
                  required
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  autoComplete="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="field"
                  required
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="field"
                  required
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={6}
                  className="field"
                  required
                ></textarea>
              </div>
            </fieldset>
            <button type="submit" disabled={status === 'sending'} className="btn-primary w-full mt-6">
              <Send className="w-4 h-4" />
              {status === 'sending' ? 'Sending…' : 'Send message'}
            </button>
            {status === 'success' && (
              <p role="status" className="text-green-400 text-center mt-4">
                Message sent successfully!
              </p>
            )}
            {status === 'error' && (
              <p role="alert" className="text-red-400 text-center mt-4">
                We couldn’t send your message. Please try again or email{' '}
                <a className="underline" href="mailto:board@dreamon.world">
                  board@dreamon.world
                </a>
                .
              </p>
            )}
          </form>

          <div className="mt-16 pt-8 border-t border-zinc-800">
            <h2 className="text-2xl font-bold mb-4">Contact the Board of Directors</h2>
            <p className="text-zinc-400 mb-4">
              Have questions or want to reach out to our Board of Directors directly?
            </p>
            <a href="mailto:board@dreamon.world" className="text-link">
              <Mail className="w-5 h-5" />
              board@dreamon.world
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
