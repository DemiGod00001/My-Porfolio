import { Briefcase, GraduationCap, Heart } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">About Me</h2>
          <p className="text-lg text-gray-600">
            Get to know more about my background and journey
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            I am a passionate full-stack developer who enjoys building user-friendly 
            interfaces and powerful backend systems that solve real-world problems 
            through code. With a strong foundation in modern web technologies, 
            I specialize in creating responsive, accessible, and high-performance web
             applications from end to end.
          </p>
          <p className="text-lg text-gray-700 leading-relaxed">
            My journey in web development started with a curiosity about how 
            websites work, which grew into a deep appreciation for clean code, 
            scalable architecture, and thoughtful design. I thrive on collaboration 
            working with teams to transform ideas into production-ready solutions and I’m always eager to explore new technologies and tackle complex challenges.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <div className="bg-gray-900 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
              <Briefcase size={24} />
            </div>
            <h3 className="font-bold text-gray-900 mb-2">Experience</h3>
            <p className="text-gray-600">3+ years in web development</p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <div className="bg-gray-900 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
              <GraduationCap size={24} />
            </div>
            <h3 className="font-bold text-gray-900 mb-2">Education</h3>
            <p className="text-gray-600">Ghana Communication Technology University & certified</p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <div className="bg-gray-900 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart size={24} />
            </div>
            <h3 className="font-bold text-gray-900 mb-2">Interests</h3>
            <p className="text-gray-600">Open source, UI/UX, Teaching</p>
          </div>
        </div>

        <div className="text-center">
          <a
            href="#"
            download
            className="inline-flex items-center gap-2 bg-gray-900 text-white px-8 py-3 rounded-lg hover:bg-gray-800 transition-colors"
          >
            Download Resume
          </a>
        </div>
      </div>
    </section>
  );
}
