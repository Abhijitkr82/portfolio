import React from "react";

function App() {
  return (
    <div className="bg-gray-100 min-h-screen text-gray-800">

      {/* Navbar */}
      <nav className="bg-white shadow-md p-4 flex justify-between">
        <h1 className="text-xl font-bold">Abhijit Kumar Singh</h1>
        <div className="space-x-4">
          <a href="#about" className="hover:text-blue-500">About</a>
          <a href="#skills" className="hover:text-blue-500">Skills</a>
          <a href="#projects" className="hover:text-blue-500">Projects</a>
          <a href="#contact" className="hover:text-blue-500">Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="text-center py-16 bg-blue-600 text-white">
        <h2 className="text-4xl font-bold mb-4">
          BCA Final Year Student
        </h2>
        <p className="text-lg">
          Aspiring Software & Web Developer
        </p>
      </section>

      {/* About */}
      <section id="about" className="p-8 max-w-4xl mx-auto">
        <h3 className="text-2xl font-semibold mb-4">About Me</h3>
        <p>
          I am a motivated BCA final-year student with knowledge of Java,
          JavaScript, MySQL, and React.js. I am looking for internship
          opportunities to enhance my development skills and work on real-world projects.
        </p>
      </section>

      {/* Skills */}
      <section id="skills" className="bg-white p-8">
        <h3 className="text-2xl font-semibold text-center mb-6">Technical Skills</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
          <div className="bg-gray-100 p-4 rounded-lg text-center shadow">Java</div>
          <div className="bg-gray-100 p-4 rounded-lg text-center shadow">JavaScript</div>
          <div className="bg-gray-100 p-4 rounded-lg text-center shadow">HTML</div>
          <div className="bg-gray-100 p-4 rounded-lg text-center shadow">CSS</div>
          <div className="bg-gray-100 p-4 rounded-lg text-center shadow">MySQL</div>
          <div className="bg-gray-100 p-4 rounded-lg text-center shadow">React.js</div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="p-8 max-w-4xl mx-auto">
        <h3 className="text-2xl font-semibold mb-6">Projects</h3>
        <div className="bg-white shadow-lg rounded-lg p-6">
          <h4 className="text-xl font-bold mb-2">Personal Portfolio Website</h4>
          <p>
            Developed a responsive portfolio website using React and Tailwind CSS
            to showcase my skills and projects.
          </p>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-gray-200 p-8 text-center">
        <h3 className="text-2xl font-semibold mb-4">Contact Me</h3>
        <p>Email: abhijitkrsingh33@gmail.com</p>
        <p>Phone: 8274898255</p>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white text-center p-4">
        © 2026 Abhijit Kumar Singh | All Rights Reserved
      </footer>

    </div>
  );
}

export default App;
