import { motion } from 'framer-motion'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import { staggerContainer, fadeUp, viewportOnce } from '../../lib/motion'

const photos = [
  {
    src: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=700&auto=format&fit=crop',
    alt: 'Firm reception area',
  },
  {
    src: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?q=80&w=700&auto=format&fit=crop',
    alt: 'Meeting room',
  },
  {
    src: 'https://images.unsplash.com/photo-1568992687947-868a62a9f521?q=80&w=700&auto=format&fit=crop',
    alt: 'Office exterior signage',
  },
]

export default function OfficeGallery() {
  return (
    <section className="py-24 bg-sand/50">
      <Container>
        <SectionHeading
          eyebrow="Visit Us"
          title="Our Office in Rungiri"
          align="center"
        />
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-12 grid md:grid-cols-3 gap-6"
        >
          {photos.map((photo, i) => (
            <motion.img
              key={photo.alt}
              custom={i}
              variants={fadeUp}
              src={photo.src}
              alt={photo.alt}
              className="rounded-2xl w-full h-64 object-cover shadow-soft"
            />
          ))}
        </motion.div>
      </Container>
    </section>
  )
}