import { getCachedGlobal } from '@/utilities/getGlobals'
import Link from 'next/link'
import Image from 'next/image'
import { CMSLink } from '@/components/Link'
import { getPatakData } from '@/content/getPatakData'
import { Newsletter } from './Newsletter'

export async function Footer() {
  const footerData = await getCachedGlobal('footer', 1)()
  const { company, logo } = await getPatakData()
  const navItems = footerData?.navItems || []
  return (
    <footer className="patak-footer">
      <div className="patak-wrap">
        <div
          className={`patak-footer-top${footerData.newsletter?.enabled !== false ? ' patak-footer-with-newsletter' : ''}`}
        >
          <div>
            <Link href="/" className="patak-brand">
              <Image src={logo} alt="Patak Holdings" width={210} height={68} />
            </Link>
            <p>
              {footerData.tagline}
              <br />
              {footerData.description}
            </p>
          </div>
          <nav aria-label="Footer navigation">
            {navItems.map(({ link }, index) => (
              <CMSLink key={index} {...link} />
            ))}
          </nav>
          <div>
            <p className="patak-eyebrow">{footerData.officeLabel}</p>
            <p>{company.address}</p>
            <a href={company.telephone}>{company.phone}</a>
          </div>
          {footerData.newsletter?.enabled !== false && (
            <Newsletter content={footerData.newsletter} />
          )}
        </div>
        <div className="patak-footer-bottom">
          <span>
            © {new Date().getFullYear()} {footerData.copyright}
          </span>
          <span>{footerData.locations}</span>
        </div>
      </div>
    </footer>
  )
}
