const TESTIMONIALS = [
  {
    quote:
      "Thanks Shawn you did a great job in my case, great customer service. I totally recommend this lawyers.",
    author: "Maggie Romero",
    meta: "12 days ago",
  },
  {
    quote:
      "Shawn and his team were amazing throughout my entire case. They kept me informed every step of the way and got me a great settlement. Highly recommend!",
    author: "Robert Chen",
    meta: "3 weeks ago",
  },
  {
    quote:
      "Professional, responsive, and got results. They handled everything with my insurance company and I didn't have to worry about a thing.",
    author: "Maria Gonzalez",
    meta: "1 month ago",
  },
];

export default function AuthorityTestimonialBand() {
  return (
    <section className="bg-slate-900 text-white section-padding" aria-labelledby="testimonials-heading">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <h2 id="testimonials-heading" className="text-2xl font-bold sm:text-3xl text-center mb-6">
          What Our Clients Say
        </h2>
        <p className="text-slate-300 text-center mb-6 max-w-xl mx-auto">
          Real reviews from real clients across Los Angeles County
        </p>
        <div className="flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory md:grid md:grid-cols-3 md:overflow-visible md:snap-none">
          {TESTIMONIALS.map(({ quote, author, meta }) => (
            <blockquote
              key={author}
              className="flex-shrink-0 w-[85vw] max-w-md snap-center rounded-lg border border-slate-700 bg-slate-800 p-5 md:w-auto"
            >
              <p className="text-yellow-300 font-semibold mb-2">★★★★★</p>
              <p className="text-slate-200">&ldquo;{quote}&rdquo;</p>
              <footer className="mt-4">
                <cite className="not-italic font-semibold text-white">{author}</cite>
                <p className="text-sm text-slate-400">{meta}</p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
