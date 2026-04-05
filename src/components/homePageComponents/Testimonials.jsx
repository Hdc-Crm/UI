export default function Testimonials() {
  const testimonials = [
    {
      name: "Alice Johnson",
      role: "Marketing Manager",
      feedback: "CRMPro transformed our lead management. Our sales team is now more efficient than ever!"
    },
    {
      name: "Michael Lee",
      role: "CEO, Beta Corp",
      feedback: "The dashboard is clean and intuitive. Tracking KPIs has never been easier."
    },
    {
      name: "Sara Williams",
      role: "Product Owner",
      feedback: "Automating our workflows saved hours of manual work every week. Highly recommend!"
    }
  ];

  return (
    <section className="py-24 px-6 bg-black/90">
      <div className="max-w-6xl mx-auto text-center">
        <h3 className="text-4xl font-bold mb-12">What Our Clients Say</h3>

        <div className="grid sm:grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="bg-white/10 border border-white/20 rounded-2xl p-6 shadow-2xl"
            >
              <p className="text-zinc-400 mb-4">“{t.feedback}”</p>
              <h4 className="text-lg font-semibold">{t.name}</h4>
              <p className="text-zinc-500 text-sm">{t.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}