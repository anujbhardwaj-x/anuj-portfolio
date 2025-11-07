export default function ResumeSection() {
  return (
    <section id="resume" className="py-12">
      <h2 className="text-2xl font-semibold">Resume</h2>
      <div className="mt-4 border rounded overflow-hidden" style={{height: '640px'}}>
        <iframe src="/resume.pdf" className="w-full h-full"></iframe>
      </div>
    </section>
  );
}
