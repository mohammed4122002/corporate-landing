import Logo from "@/components/Helper/Logo"
import { NAVLINKS } from "@/constant/conatant"
import Link from "next/link"
import {
  FaDribbble,
  FaEnvelope,
  FaFacebookF,
  FaLinkedinIn,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaTwitter,
} from "react-icons/fa"

const SOCIAL_LINKS = [
  { id: "linkedin", icon: <FaLinkedinIn />, href: "#" },
  { id: "twitter", icon: <FaTwitter />, href: "#" },
  { id: "dribbble", icon: <FaDribbble />, href: "#" },
  { id: "facebook", icon: <FaFacebookF />, href: "#" },
]

const CONTACT_INFO = [
  { id: "phone", label: "+970 484 8203", icon: <FaPhoneAlt /> },
  { id: "email", label: "info@almahabba.ps", icon: <FaEnvelope /> },
  { id: "address", label: "Gaza – Palestine", icon: <FaMapMarkerAlt /> },
]

const Footer = () => {
  return (
    <footer className="bg-gradient-to-b from-black via-[#0f0f14] to-[#0b0b10] text-white">
      <div className="w-[90%] lg:w-[80%] mx-auto py-16 space-y-12">
        <div className="rounded-3xl border border-white/10 bg-white/5 px-8 py-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 shadow-[0_35px_120px_rgba(0,0,0,0.65)]">
          <div className="space-y-3">
            <p className="text-xs uppercase tracking-[0.32em] text-[#b69974] font-semibold">
              Let&apos;s talk
            </p>
            <h3 className="text-2xl md:text-3xl font-bold">
              Ready to launch your next digital move?
            </h3>
            <p className="text-white/60 md:max-w-[540px] leading-7">
              We blend strategy, design, and technology to build experiences that win trust and convert new customers.
            </p>
          </div>
          <button className="self-start lg:self-auto px-6 py-3 rounded-full bg-[#b69974] text-black font-semibold tracking-wide hover:-translate-y-1 transition-transform duration-200 shadow-[0_20px_70px_rgba(182,153,116,0.4)]">
            Schedule a call
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="space-y-4">
            <Logo />
            <p className="text-white/60 leading-7">
              CorpBox is a digital-first agency crafting bold brands, performant products, and marketing that grows with you.
            </p>
            <div className="flex items-center gap-3">
              {SOCIAL_LINKS.map((item) => (
                <Link
                  key={item.id}
                  href={item.href}
                  className="w-10 h-10 rounded-full border border-white/15 bg-white/5 flex items-center justify-center text-white hover:text-black hover:bg-[#b69974] hover:border-[#b69974] transition-colors duration-200"
                >
                  {item.icon}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Navigation</h4>
            <div className="grid grid-cols-2 gap-y-3 gap-x-6">
              {NAVLINKS.map((link) => (
                <Link
                  key={link.id}
                  href={link.url}
                  className="text-white/70 hover:text-[#b69974] transition-colors"
                >
                  {link.lable}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <div className="space-y-4">
              {CONTACT_INFO.map((item) => (
                <div key={item.id} className="flex items-center gap-3 text-white/70">
                  <span className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#b69974]">
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Newsletter</h4>
            <p className="text-white/60 leading-7">
              Fresh ideas, no spam. One email a month on design, launches, and growth.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="Work email"
                className="flex-1 rounded-full bg-white/5 border border-white/15 px-5 py-3 text-white placeholder:text-white/40 outline-none focus:border-[#b69974] focus:shadow-[0_0_0_4px_rgba(182,153,116,0.18)]"
              />
              <button className="px-5 py-3 rounded-full bg-[#b69974] text-black font-semibold hover:-translate-y-1 transition-transform duration-200 shadow-[0_15px_50px_rgba(182,153,116,0.35)]">
                Join
              </button>
            </div>
            <p className="text-xs text-white/40">Unsubscribe anytime.</p>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between text-sm text-white/60">
          <p>© {new Date().getFullYear()} CorpBox Agency. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="#" className="hover:text-[#b69974] transition-colors">
              Privacy
            </Link>
            <Link href="#" className="hover:text-[#b69974] transition-colors">
              Terms
            </Link>
            <Link href="#" className="hover:text-[#b69974] transition-colors">
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
