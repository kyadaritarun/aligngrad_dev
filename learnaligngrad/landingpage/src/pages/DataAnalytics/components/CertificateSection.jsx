import { certificate } from '../data/content'
import SectionHeading from './SectionHeading'
import FadeIn from './FadeIn'
import certificatePreview from '../assets/da-certificate.jpg'

export default function CertificateSection() {
  return (
    <section id="certificate" className="da-section bg-[color:var(--da-paper)]">
      <div className="container-page da-grid da-grid--middle">
        <FadeIn className="da-span-5" y={12} x={-8}>
          <SectionHeading eyebrow="Certificate" title={certificate.title} />
          <p className="da-body">{certificate.when}</p>
          {certificate.use ? <p className="da-body">{certificate.use}</p> : null}
        </FadeIn>

        <FadeIn className="da-span-7 da-cert-col" y={12} scale={0.98} delay={0.08}>
          <div className="da-cert-frame">
            <img
              className="da-cert-image"
              src={certificatePreview}
              alt="AlignGrad Academy certificate of completion for the Data Analytics program"
            />
          </div>
          <p className="da-cert-caption">Sample AlignGrad Academy certificate preview</p>
        </FadeIn>
      </div>
    </section>
  )
}
