'use client';

export function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="bg-gradient-to-br from-blue-50 to-white dark:from-gray-900 dark:to-gray-800 py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-8">
          <div className="flex-1">
            <h1 className="font-bold mb-2 dark:text-white">Soham J. Aru</h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
              Learning to build websites one line of code at a time
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => scrollToSection('projects')}
              className="bg-blue-600 dark:bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors shadow-md"
            >
              View Projects
            </button>
            <button
              onClick={() => scrollToSection('resume')}
              className="bg-white dark:bg-gray-800 text-blue-600 dark:text-blue-400 px-6 py-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors shadow-md border border-blue-600 dark:border-blue-400"
            >
              Download Resume
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}