export function Skills() {
  const skills = [
    { name: 'HTML', description: 'Semantic markup and structure' },
    { name: 'CSS', description: 'Styling and layouts' },
    { name: 'Responsive Design', description: 'Mobile-first approach' },
    { name: 'Basic JavaScript', description: 'Interactive features' },
    { name: 'Python', description: 'Intermediate knowledge of Python' },
    { name: 'UI/UX', description: 'UI Designing' },
  ];

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-bold text-center mb-12 dark:text-white">Skills</h2>
        <div className="skills-scroll flex gap-6 overflow-x-auto pb-4">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow min-w-[200px] flex-shrink-0"
            >
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl text-blue-600 dark:text-blue-400 font-bold">
                  {skill.name.charAt(0)}
                </span>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">{skill.name}</h3>
              <p className="text-gray-600 dark:text-gray-300">{skill.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}