const skills = [
  "C++",
  "Python",
  "JavaScript",
  "React",
  "HTML",
  "CSS",
  "Tailwind CSS",
  "Machine Learning",
  "Pandas",
  "NumPy",
  "Power BI",
  "Tableau",
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="px-8 py-28 bg-black/40 backdrop-blur-md"
    >

      <div className="max-w-7xl mx-auto">

        <h2 className="text-5xl font-bold mb-16 text-blue-500">
          Skills
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">

          {skills.map((skill) => (

            <div
              key={skill}
              className="bg-gray-950/70 backdrop-blur-md border border-gray-800 rounded-3xl p-8 text-center hover:border-blue-500 hover:-translate-y-2 hover:shadow-blue-500/20 hover:shadow-2xl transition duration-300"
            >

              <p className="text-lg font-medium">
                {skill}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}