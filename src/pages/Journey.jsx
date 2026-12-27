import Footer from '@/components/layout/Footer'

// Edit this list to tell your own story
const steps = [
  { title: 'IT diploma undergraduate', text: 'Studying Information Technology.' },
  { title: 'Full-stack web and mobile', text: 'Learning by building real projects such as WildLifeX and Trail Tales.' },
  { title: 'Real-world systems', text: 'SPID File Management System, for tracking physical files.' },
  { title: 'Exploring next', text: 'Software development, game development and new technology.' },
]

const Journey = () => (
  <div className="relative min-h-screen bg-white">
    <section className="mx-auto max-w-2xl px-6 py-28">
      <h2 className="mb-12 text-center text-4xl font-bold text-deep-navy md:text-5xl">My Journey</h2>
      <ol className="space-y-4">
        {steps.map((step) => (
          <li key={step.title} className="rounded-xl border border-deep-navy/10 bg-mist/40 p-6">
            <h3 className="mb-1 text-xl font-bold text-deep-navy">{step.title}</h3>
            <p className="text-midnight/75">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
    <Footer />
  </div>
)

export default Journey
