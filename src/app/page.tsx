export default function Home() {
  return (
    <main className="min-h-screen bg-sky-200 flex flex-col items-center p-10 gap-10">

      {/* World of AI */}
      <h1 className="text-5xl font-extrabold text-yellow-500 drop-shadow-lg">
        World of AI
      </h1>

      {/* Home */}
      <h2 className="text-3xl font-bold text-pink-500">
        Home
      </h2>

      {/* Next.js Glass Box */}
      <div className="bg-white/20 backdrop-blur-xl border border-white/30 rounded-3xl p-8 max-w-xl shadow-xl">
        <p className="text-yellow-300 text-center text-lg font-semibold">
          Next.js is a powerful React framework used for building fast,
          scalable, secure, SEO friendly, modern web applications easily.
        </p>
      </div>

      {/* Power of AI */}
      <h2 className="text-4xl font-extrabold text-red-600">
        Power of AI
      </h2>

      {/* AI Boxes */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl">

        {[
          "AI improves healthcare by assisting doctors with accurate diagnoses.",
          "Artificial Intelligence boosts productivity through smart automation.",
          "AI helps students learn faster with personalized education systems.",
          "Businesses grow rapidly using AI driven data analysis tools.",
          "AI enhances daily life through smart assistants and recommendations."
        ].map((text, index) => (
          <div
            key={index}
            className="bg-white/25 backdrop-blur-lg border border-white/30 rounded-2xl p-6 shadow-lg text-center font-semibold"
          >
            {text}
          </div>
        ))}

      </div>

    </main>
  );
}