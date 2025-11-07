export default function Contact() {
  return (
    <section id="contact" className="py-12">
      <h2 className="text-2xl font-semibold">Contact</h2>
      <form action="/api/contact" method="post" className="mt-4 max-w-xl space-y-3">
        <input name="name" placeholder="Your name" className="w-full p-3 rounded border" required />
        <input name="email" placeholder="Your email" className="w-full p-3 rounded border" required />
        <textarea name="message" placeholder="Your message" className="w-full p-3 rounded border h-28" required />
        <div><button className="btn" type="submit">Send Message</button></div>
      </form>
    </section>
  );
}
