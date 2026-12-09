import { motion } from 'framer-motion'
import { FaLinkedin, FaBuilding, FaCalendarAlt, FaMotorcycle, FaGlobe, FaEnvelope, FaUserTie } from 'react-icons/fa'

const FoundingTeam = () => {
  const founders = [
    {
      name: 'Sarathi',
      role: 'Founder & CEO',
      initials: 'S',
      linkedin: 'https://www.linkedin.com/in/sarathishade?utm_source=share_via&utm_content=profile&utm_medium=member_android',
      description:
        'Spearheading product vision, platform strategy, and technology at Nexshade Smart Mobility. Passionate about solving everyday student commuting challenges through sustainable, community-driven mobility solutions.',
    },
    {
      name: 'Sree Lenin',
      role: 'Co-founder & COO',
      initials: 'SL',
      linkedin: 'https://www.linkedin.com/in/sree-lenin-?utm_source=share_via&utm_content=profile&utm_medium=member_android',
      description:
        'Leading operations, campus community expansion, and user safety initiatives. Focused on building reliable day-to-day ride-sharing workflows, verification standards, and partnerships across college campuses.',
    },
  ]

  const companyDetails = [
    {
      icon: FaBuilding,
      label: 'Company Name',
      value: 'Nexshade Smart Mobility Private Limited',
    },
    {
      icon: FaCalendarAlt,
      label: 'Incorporation Date',
      value: '10 October 2025',
    },
    {
      icon: FaMotorcycle,
      label: 'Product',
      value: 'SHADE (Share A Ride)',
    },
    {
      icon: FaGlobe,
      label: 'Website',
      value: 'https://theshadeapp.com',
      href: 'https://theshadeapp.com',
    },
    {
      icon: FaEnvelope,
      label: 'Official Contact Email',
      value: 'support@theshadeapp.com',
      href: 'mailto:support@theshadeapp.com',
    },
  ]

  return (
    <section id="founding-team" className="py-20 bg-gradient-to-b from-primary/10 via-white to-primary/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-enigma text-secondary mb-6">
            Meet the <span className="text-primary">Founding Team</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-primary to-transparent mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 font-metropolis max-w-2xl mx-auto">
            The leadership behind SHADE, committed to making student mobility safer, smarter, and more affordable.
          </p>
        </motion.div>

        {/* Founder Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-16">
          {founders.map((founder, index) => (
            <motion.div
              key={founder.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              whileHover={{ y: -6 }}
              className="bg-white rounded-2xl p-8 shadow-md hover:shadow-xl border border-primary/10 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-[#4a12c0] flex items-center justify-center text-white font-enigma text-xl shadow-md flex-shrink-0">
                    {founder.initials || <FaUserTie />}
                  </div>
                  <div>
                    <h3 className="text-2xl font-enigma text-secondary">
                      {founder.name}
                    </h3>
                    <p className="text-sm font-metropolis font-semibold text-primary uppercase tracking-wider mt-0.5">
                      {founder.role}
                    </p>
                  </div>
                </div>

                <p className="text-gray-700 font-metropolis leading-relaxed mb-6">
                  {founder.description}
                </p>
              </div>

              <div className="pt-4 border-t border-gray-100">
                <a
                  href={founder.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-primary/10 text-primary hover:bg-primary hover:text-white font-metropolis font-medium text-sm transition-all duration-300"
                >
                  <FaLinkedin className="text-lg" />
                  <span>Connect on LinkedIn</span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Company Information */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-5xl mx-auto bg-white rounded-2xl p-8 md:p-10 shadow-md border border-primary/10"
        >
          <div className="text-center md:text-left mb-8">
            <h3 className="text-2xl md:text-3xl font-enigma text-secondary mb-2">
              Company Information
            </h3>
            <p className="text-gray-600 font-metropolis text-sm">
              Corporate and official contact details for SHADE.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {companyDetails.map((item) => (
              <div
                key={item.label}
                className="flex items-start gap-3.5 p-4 rounded-xl bg-primary/5 border border-primary/10"
              >
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-[#4a12c0] flex items-center justify-center text-white flex-shrink-0 shadow-sm">
                  <item.icon size={16} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-metropolis font-semibold uppercase tracking-wider text-gray-500 mb-1">
                    {item.label}
                  </p>
                  {item.href ? (
                    <a
                      href={item.href}
                      target={item.href.startsWith('http') ? '_blank' : undefined}
                      rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="text-sm md:text-base font-metropolis font-medium text-primary hover:underline break-all"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-sm md:text-base font-metropolis font-medium text-secondary break-words">
                      {item.value}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default FoundingTeam
