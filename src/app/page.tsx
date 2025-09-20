export default function Home() {
  return (
    <section className="text-center">
      <h2 className="text-4xl font-bold mb-4">Welcome to Study Next</h2>
      <p className="text-lg text-gray-700 max-w-2xl mx-auto">
        Study Next is your digital companion for smarter learning. Whether you’re 
        preparing for exams, exploring new skills, or diving into programming, 
        we provide structured resources and guidance to help you succeed. 
        Learn, practice, and grow with Study Next.
      </p>
      <img
        src="/home.jpg"
        alt="Study Workspace"
        className="rounded-2xl shadow-lg mx-auto mt-6"
      />
    </section>
  );
}
