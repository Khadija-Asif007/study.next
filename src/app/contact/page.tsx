export default function Contact() {
  return (
    <section className="max-w-3xl mx-auto text-center">
      <h2 className="text-4xl font-bold mb-4">Contact Us</h2>
      <p className="text-lg text-gray-700 mb-8">
        Got questions or feedback? We’re here to help! Fill out the form below 
        and connect with the Study Next team.
      </p>

      {/* Image */}
      <img
        src="/contact.jpg"
        alt="Contact Illustration"
        className="rounded-2xl shadow-lg mx-auto mb-10"
      />

      {/* Contact Form */}
      <form className="bg-white shadow-lg rounded-2xl p-6 space-y-4 text-left">
        <div>
          <label className="block text-gray-700 font-medium mb-1">Name</label>
          <input
            type="text"
            placeholder="Enter your name"
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
            required
          />
        </div>

        <div>
          <label className="block text-gray-700 font-medium mb-1">Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
            required
          />
        </div>

        <div>
          <label className="block text-gray-700 font-medium mb-1">Message</label>
          <textarea
            placeholder="Write your message..."
            rows={4}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
            required
          ></textarea>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
        >
          Send Message
        </button>
      </form>
    </section>
  );
}
