export default function Projects() {
  return (
    <section
      id="projects"
      className="max-w-7xl mx-auto px-8 py-28"
    >

      <h2 className="text-5xl font-bold mb-16 text-blue-500">
        Projects
      </h2>

      <div className="grid md:grid-cols-2 gap-10">

        {/* Project 1 */}
        <div className="bg-gray-950/70 backdrop-blur-md p-8 rounded-3xl border border-gray-800 hover:border-blue-500 hover:-translate-y-3 hover:shadow-blue-500/20 hover:shadow-2xl transition duration-300">

          <h3 className="text-3xl font-bold mb-5">
            Asteroid Hazard Prediction
          </h3>

          <p className="text-gray-400 mb-5 leading-8 text-lg">

            Machine learning model that predicts hazardous asteroids
            using NASA datasets and classification algorithms.

          </p>

          <p className="text-blue-400 mb-6 text-lg">
            Python • Pandas • Scikit-learn
          </p>

          <a
            href="https://github.com/karunakarsharma356"
            target="_blank"
            rel="noopener noreferrer"
            className="underline text-lg"
          >
            View Project
          </a>

        </div>

        {/* Project 2 */}
        <div className="bg-gray-950/70 backdrop-blur-md p-8 rounded-3xl border border-gray-800 hover:border-blue-500 hover:-translate-y-3 hover:shadow-blue-500/20 hover:shadow-2xl transition duration-300">

          <h3 className="text-3xl font-bold mb-5">
            Data Analytics Dashboard
          </h3>

          <p className="text-gray-400 mb-5 leading-8 text-lg">

            Interactive dashboard built using Power BI
            and Tableau for business insights and analytics.

          </p>

          <p className="text-blue-400 mb-6 text-lg">
            Power BI • Tableau • Excel
          </p>

          <a
            href="https://github.com/karunakarsharma356"
            target="_blank"
            rel="noopener noreferrer"
            className="underline text-lg"
          >
            View Project
          </a>

        </div>

      </div>

    </section>
  );
}