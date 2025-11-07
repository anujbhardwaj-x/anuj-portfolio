import Image from 'next/image';

export default function ProjectCard({ project }: { project: any }) {
  return (
    <article className="card p-4 hover:scale-[1.01] transition">
      <h3 className="font-semibold text-lg">{project.title}</h3>
      <p className="mt-2 text-sm opacity-80">{project.description}</p>
      <div className="mt-3 flex gap-3">
        {project.github && <a href={project.github} target="_blank" rel="noreferrer" className="underline">GitHub</a>}
        {project.demo && <a href={project.demo} target="_blank" rel="noreferrer" className="underline">Live</a>}
      </div>
      {project.images && project.images.length>0 && (
        <div className="mt-4 grid grid-cols-2 gap-2">
          {project.images.map((img:string,i:number)=>(
            <div key={i} className="relative aspect-video rounded overflow-hidden border">
              <Image src={img} alt={project.title} fill className="object-cover"/>
            </div>
          ))}
        </div>
      )}
    </article>
  );
}
