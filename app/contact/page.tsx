import InquiryForm from '@/components/InquiryForm'

export default async function Page({searchParams}:{searchParams:Promise<{trip?:string}>}) {
  const {trip} = await searchParams
  return <section className="wrap section split"><div><p className="eyebrow">Kudratt Escapes</p><h1>Contact the agency</h1><p className="lead">Tell us which trip you have in mind. We’ll help you confirm dates, prices and availability.</p>
  <div className="contact-list"><a href="tel:+919653386936">+91 96533 86936</a><a href="tel:+919816384897">+91 98163 84897</a><a href="mailto:kudratttravels@gmail.com">kudratttravels@gmail.com</a><a href="https://wa.me/919653386936">Chat on WhatsApp →</a><a href="https://www.instagram.com/kudratt_escapes/">Instagram</a><a href="https://www.linkedin.com/in/kudratt-escapes-tours-4764823a0/">LinkedIn</a></div></div>
  <InquiryForm key={trip} trip={trip || ''} /></section>
}
