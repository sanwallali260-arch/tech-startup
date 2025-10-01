// app/page.tsx

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-900 p-8">
      {/* Heading */}
      <h1 className="text-5xl font-bold text-white mb-4">
        Innovate with Us
      </h1>

      {/* Subtext */}
      <p className="text-lg text-gray-300 mb-6 text-center max-w-xl">
        Building the future with cutting-edge technology and creative solutions.  
        Join us on our journey to make ideas come alive.
      </p>

      {/* Picture */}
      <img
        src="/tech.jpg"
        alt="Technology"
        className="max-w-3xl w-full rounded-2xl shadow-lg"
      />
    </main>
  );
}
