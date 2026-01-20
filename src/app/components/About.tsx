import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';

export function About() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-800">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-bold text-center mb-12 dark:text-white">About Me</h2>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="flex justify-center">
            <ImageWithFallback
              src="YOUR_IMAGE_URL_HERE"
              alt="Profile"
              className="w-64 h-64 rounded-full object-cover shadow-lg"
            />
          </div>
          <div>
            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              Hey there! I got into web development about six months ago after seeing my
              friend redesign a local coffee shop's website. Thought to myself, "I could
              probably figure that out," and here we are. Still learning, still making
              mistakes, but having a lot of fun with it.
            </p>
            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              Right now I'm working my way through HTML and CSS fundamentals. The tricky
              part? Flexbox. The satisfying part? When something finally looks good on
              both my laptop and my phone. I've been building small projects to practice—
              nothing fancy yet, but each one teaches me something new.
            </p>
            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
              Outside of coding, you'll find me sketching website layouts in my notebook
              (old habit from my design days) or trying to convince my family that "no, I
              can't hack someone's Instagram." I'm looking forward to picking up JavaScript
              next and maybe diving into some real freelance work.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}