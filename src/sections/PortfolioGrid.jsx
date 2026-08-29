import FloatingContainer from '../components/animation/FloatingContainer.jsx'

const projects = [
  {
    title: 'Redefining Luxury',
    category: 'Brand Identity',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&q=80',
  },
  {
    title: 'Digital Evolution',
    category: 'Digital Experience',
    image: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?w=800&q=80',
  },
  {
    title: 'Future Forward',
    category: 'Strategy',
    image: 'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?w=800&q=80',
  },
  {
    title: 'Bold Vision',
    category: 'Visual Identity',
    image: 'https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?w=800&q=80',
  },
  {
    title: 'Connected World',
    category: 'Brand Architecture',
    image: 'https://images.unsplash.com/photo-1614851099511-773084f6911d?w=800&q=80',
  },
  {
    title: 'Pure Craft',
    category: 'Packaging Design',
    image: 'https://images.unsplash.com/photo-1557672172-298e090bd0f1?w=800&q=80',
  },
]

function ProjectCard({ project }) {
  return (
    <a href="#" className="group block relative overflow-hidden rounded-none">
      <div className="overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full aspect-[3/4] object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          loading="lazy"
        />
      </div>
      <div className="mt-4">
        <h3 className="text-lg md:text-xl font-bold uppercase tracking-tight">
          {project.title}
        </h3>
        <p className="text-xs uppercase tracking-wider text-white/50 mt-1">
          {project.category}
        </p>
      </div>
    </a>
  )
}

export default function PortfolioGrid() {
  const leftColumn = projects.filter((_, i) => i % 2 === 0)
  const rightColumn = projects.filter((_, i) => i % 2 !== 0)

  return (
    <section className="px-6 md:px-12 py-24 md:py-32">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="mb-16 md:mb-24">
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-black uppercase tracking-tighter">
            Selected Work
          </h2>
        </div>

        {/* Two-column staggered grid */}
        <div className="flex flex-col md:flex-row gap-6 md:gap-8">
          {/* Left column — narrower, slower parallax */}
          <div className="w-full md:w-5/12 flex flex-col gap-12 md:gap-16 md:mt-24">
            {leftColumn.map((project, i) => (
              <FloatingContainer key={project.title} speed={0.3 + i * 0.15}>
                <ProjectCard project={project} />
              </FloatingContainer>
            ))}
          </div>

          {/* Right column — wider, faster parallax */}
          <div className="w-full md:w-7/12 flex flex-col gap-12 md:gap-16">
            {rightColumn.map((project, i) => (
              <FloatingContainer key={project.title} speed={0.6 + i * 0.2}>
                <ProjectCard project={project} />
              </FloatingContainer>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
