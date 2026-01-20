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
              Hi, I'm Som. I'm someone who stays calm, patient, and focused, and I
              tend to work best when I can tune out the noise and concentrate on
              things I actually enjoy. I like spending time on my own projects,
              whether that's designing, building, or just figuring things out at
              my own pace. I'm working toward becoming a UI designer/developer,
              and I'm especially drawn to modern technology—clean interfaces,
              smooth interactions, and thoughtful details. I care about clarity,
              balance, and creating things that feel natural to use rather than forced.
            </p>
            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              Right now, I'm working through HTML and CSS fundamentals, getting
              comfortable with layout, spacing, and responsiveness. Flexbox still
              trips me up sometimes, but seeing a layout finally work on both my
              laptop and my phone makes it worth it. Alongside that, I'm learning
              Python and starting to explore AI and machine learning, piece by piece.
              I'm also getting familiar with UI design tools like Figma to better
              understand how design decisions translate into real interfaces. I've
              been building small projects to practice—nothing flashy yet, but each
              one teaches me something useful and moves me forward.
            </p>
            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
              Outside of coding, I spend a lot of time around tech in general—phones,
              PCs, and anything new that catches my interest. I'm also into cars and
              bikes, and I still do a bit of drawing now and then. Traveling is
              something I enjoy, whether it's exploring new places or just stepping
              away for a while. On the learning side, I'm planning to pick up
              JavaScript next and I've started learning Flutter to get into mobile
              app development. I'm aiming to eventually turn these skills into
              real-world projects and freelance work.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}