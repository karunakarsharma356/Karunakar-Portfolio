export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center text-center px-6 relative overflow-hidden">

      {/* Glow Effects */}
      <div className="absolute w-72 h-72 bg-blue-500/20 rounded-full blur-3xl top-20 left-10"></div>

      <div className="absolute w-72 h-72 bg-purple-500/20 rounded-full blur-3xl bottom-10 right-10"></div>

      {/* Profile */}
      <img
        src="/profile.jpg"
        alt="profile"
        className="w-44 h-44 rounded-full border-4 border-blue-500 object-cover mb-8 shadow-2xl shadow-blue-500/30 z-10 hover:scale-105 transition duration-300"
      />

      {/* Text */}
      <h2 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight z-10">

        Hi, I'm{" "}

        <span className="text-blue-500">
          Karunakar Sharma
        </span>

      </h2>

      <p className="text-gray-400 text-xl md:text-2xl max-w-3xl leading-9 z-10">

        BTech Student • Machine Learning Enthusiast •
        Data Analyst • React Developer

      </p>

      {/* Buttons */}
      <div className="mt-10 flex flex-wrap gap-5 justify-center z-10">

        <a
          href="https://github.com/karunakarsharma356/"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-2xl text-lg font-medium transition duration-300 shadow-lg shadow-blue-500/30"
        >
          GitHub
        </a>

        <a
          href="https://www.linkedin.com/in/karunakar-sharma-15b97621a"
          target="_blank"
          rel="noopener noreferrer"
          className="border border-blue-500 hover:bg-blue-500 px-8 py-4 rounded-2xl text-lg font-medium transition duration-300"
        >
          LinkedIn
        </a>

        <a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-white text-black hover:bg-gray-300 px-8 py-4 rounded-2xl text-lg font-medium transition duration-300"
        >
          Resume
        </a>

      </div>

    </section>
  );
}