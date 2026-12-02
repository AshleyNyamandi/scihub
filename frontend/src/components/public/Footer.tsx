import { Link } from "react-router";
import { BookOpen } from "lucide-react";
import { useEffect } from "react";

const FOOTER_LINKS = [
  {
    heading: "Learn",
    links: [
      { title: "Subjects", href: "/explore" },
      { title: "Past Papers", href: "/explore?type=past_paper" },
      { title: "Topical Questions", href: "/explore?type=revision_question" },
      { title: "Revision Notes", href: "/explore?type=note" },
    ],
  },
  {
    heading: "Support",
    links: [
      { title: "Exam Tips", href: "/exam-tips" },
      { title: "Practical Exams", href: "#" },
      { title: "FAQ", href: "#" },
      { title: "Career Guidance", href: "#" },
    ],
  },
  {
    heading: "Academy",
    links: [
      { title: "Tutoring", href: "/login?redirect=%2Fdashboard%2Fbookings" },
      { title: "Self-Paced Courses", href: "/login?redirect=%2Fdashboard%2Fcourses" },
      { title: "About Us", href: "/about-us" },
      { title: "Contact Us", href: "/contact" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { title: "Privacy Policy", href: "/privacy-policy" },
      { title: "Terms of Service", href: "/terms-of-service" },
      { title: "Cookie Policy", href: "/cookie-policy" },
    ],
  },
];

const Footer = () => {

  useEffect(() => {
    window.scrollTo(0,0)
  }, [])

  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        {/* Brand Column */}
        <div className="lg:col-span-4 space-y-3">
          <Link to="/" className="inline-flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-brand-600 text-white flex items-center justify-center">
              <BookOpen className="w-5 h-5" />
            </div>
            <span className="font-bold text-slate-900 tracking-tight text-base">
              SCILAND
            </span>
          </Link>

          <p className="text-sm text-slate-500 leading-relaxed max-w-sm">
            Helping students excel in ZIMSEC examinations through expert guidance and
            comprehensive past paper resources.
          </p>
        </div>

        {/* Link Columns */}
        <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
          {FOOTER_LINKS.map((section) => (
            <div key={section.heading}>
              <h6 className="footer-heading">{section.heading}</h6>
              <ul className="space-y-2.5">
                {section.links.map((link) => (
                  <li key={link.title} className="ml-2">
                    <Link to={link.href} className="footer-link">
                      {link.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="site-footer-bottom">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} SCILAND Hub. All rights reserved.</p>
          <p>
            Designed by{" "}
            <a
              href="https://www.ashleynymd.co.zw/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-brand-600 hover:underline"
            >
              Ashley
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;