import { homeFaqs } from '@/lib/seoConfig';

export function FAQ() {
  return (
    <section className="py-20 bg-gray-50" aria-labelledby="faq-heading">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 id="faq-heading" className="text-4xl font-bold text-gray-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-600">
            Answers about VLP Technologies, our services, and how we work with businesses in Noida and Delhi NCR.
          </p>
        </div>
        <div className="space-y-4">
          {homeFaqs.map((faq) => (
            <details
              key={faq.question}
              className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm"
            >
              <summary className="cursor-pointer text-lg font-semibold text-gray-900">
                {faq.question}
              </summary>
              <p className="mt-4 text-gray-600 leading-relaxed">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
