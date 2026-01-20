export function Resume() {
  return (
    <section id="resume" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="font-bold mb-6 dark:text-white">Resume</h2>
        <p className="text-lg text-gray-700 dark:text-gray-300 mb-8">
          Download my resume to learn more about my experience and skills
        </p>
        <button className="bg-blue-600 dark:bg-blue-500 text-white px-8 py-3 rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors shadow-md text-lg">
          Download Resume (PDF)
        </button>
      </div>
    </section>
  );
}