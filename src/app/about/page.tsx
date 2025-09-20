export default function About() {
  return (
    <section className="text-center">
      <h2 className="text-4xl font-bold mb-4">About Study Next</h2>
      <p className="text-lg text-gray-700 max-w-2xl mx-auto">
        Study Next was built to make education modern, accessible, and enjoyable. 
        We believe learning should be interactive and practical. Our platform 
        combines coding tutorials, study tips, and smart resources so that 
        students can stay ahead in their journey of knowledge.
      </p>
      <img
        src="/about.jpg"
        alt="Students Learning"
        className="rounded-2xl shadow-lg mx-auto mt-6"
      />
    </section>
  );
}
