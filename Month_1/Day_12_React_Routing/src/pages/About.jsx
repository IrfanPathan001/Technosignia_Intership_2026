
function About() {
  return (
    <div className="min-h-screen bg-gray-100 px-6 py-16">

      <div className="max-w-4xl mx-auto bg-white p-10 rounded-2xl shadow-lg">

        <h1 className="text-4xl font-bold text-blue-700 mb-6 text-center">
          About Us
        </h1>

        <p className="text-lg text-gray-600 leading-8 mb-5 text-center">
          Irfan Academy is a simple student management application
          developed using React JS and React Router.
        </p>

        <p className="text-lg text-gray-600 leading-8 text-center">
          Our goal is to make student information easy to
          manage and access.
        </p>

        <div className="text-center mt-8">
          <button className="bg-blue-600 hover:bg-blue-800 text-white font-semibold px-8 py-3 rounded-lg transition duration-300">
            Learn More
          </button>
        </div>

      </div>

    </div>
  );
}

export default About;
