import { memo, useCallback, useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import {
  FaLinkedin,
  FaBuilding,
  FaCalendarAlt,
  FaMotorcycle,
  FaGlobe,
  FaEnvelope,
  FaArrowRight,
  FaShieldAlt,
  FaChevronLeft,
  FaChevronRight,
} from 'react-icons/fa'
import sarathiPhoto from '../../assert/sarathi.jpeg'
import leninPhoto from '../../assert/lenin.jpeg'
import arunMozhiPhoto from '../../assert/arun_mozhi.jpg'
import mrishankPhoto from '../../assert/mrishank.jpeg'
import ebisamuelPhoto from '../../assert/ebisamuel.jpeg'

const TEAM_MEMBERS = [
  {
    id: '01',
    name: 'Sarathi',
    role: 'Co-founder & CEO',
    badgeClass: 'bg-primary text-white',
    photo: sarathiPhoto,
    photoClass: 'object-[50%_14%]',
    linkedin:
      'https://www.linkedin.com/in/sarathishade?utm_source=share_via&utm_content=profile&utm_medium=member_android',
    focus: ['Product Vision', 'Strategy', 'Platform Tech'],
    description:
      'Spearheading product vision, platform strategy, and technology at Nexshade Smart Mobility. Solving everyday student commuting challenges through sustainable, community-driven mobility.',
  },
  {
    id: '02',
    name: 'Sree Lenin',
    role: 'Co-founder & COO',
    badgeClass: 'bg-primary text-white',
    photo: leninPhoto,
    photoClass: 'object-[50%_10%]',
    linkedin:
      'https://www.linkedin.com/in/sree-lenin-?utm_source=share_via&utm_content=profile&utm_medium=member_android',
    focus: ['Operations', 'Safety Standards', 'Campus Growth'],
    description:
      'Leading operations, campus community expansion, and user safety initiatives. Focused on building reliable ride-sharing workflows, verification standards, and college partnerships.',
  },
  {
    id: '03',
    name: 'Arun Mozhi',
    role: 'CMO',
    badgeClass: 'bg-primary text-white',
    photo: arunMozhiPhoto,
    photoClass: 'object-[50%_20%] scale-[1.22]',
    linkedin:
      'https://www.linkedin.com/in/arun-mozhi-566193286?utm_source=share_via&utm_content=profile&utm_medium=member_android',
    focus: ['Brand Strategy', 'Marketing', 'Student Outreach'],
    description:
      'Driving brand strategy, marketing growth, and student outreach at SHADE. Focused on building strong campus awareness, community engagement, and user acquisition across colleges.',
  },
  {
    id: '04',
    name: 'Mrishank M',
    role: 'Member of Technical Staff',
    badgeClass: 'bg-secondary text-white',
    photo: mrishankPhoto,
    photoClass: 'object-[50%_12%]',
    linkedin: 'https://www.linkedin.com/in/mrishank-m-154749274/',
    focus: ['App Engineering', 'System Architecture', 'Scalability'],
    description:
      'Architecting and developing core platform features, real-time ride matching workflows, and reliable mobile experiences for the SHADE community.',
  },
  {
    id: '05',
    name: 'Ebi Samuel R',
    role: 'Member of Technical Staff',
    badgeClass: 'bg-secondary text-white',
    photo: ebisamuelPhoto,
    photoClass: 'object-[50%_14%]',
    linkedin: 'https://www.linkedin.com/in/ebisamuel-r2005/',
    focus: ['Full-Stack Dev', 'API Integration', 'Performance'],
    description:
      'Building responsive web and backend systems, ensuring smooth platform performance, secure integrations, and dependable user workflows across SHADE.',
  },
]

const COMPANY_DETAILS = [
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

const MemberCard = memo(({ member }) => (
  <div className="relative h-[390px] sm:h-[410px] rounded-2xl overflow-hidden border border-primary/25 shadow-lg hover:shadow-2xl hover:border-primary/50 transition-shadow duration-200 group select-none bg-[#f5f2ff] flex flex-col justify-between">
    {/* Crisp, unobscured full-bleed portrait */}
    <img
      src={member.photo}
      alt={`${member.name} - ${member.role}`}
      draggable={false}
      decoding="async"
      className={`absolute inset-0 w-full h-full object-cover pointer-events-none ${member.photoClass}`}
    />

    {/* Top accent bar */}
    <div className="relative z-10 h-1 w-full bg-gradient-to-r from-primary via-purple-400 to-indigo-500" />

    {/* Top Floating Badges */}
    <div className="px-3.5 pt-3 flex items-center justify-between gap-2 relative z-10">
      <span
        className={`inline-flex items-center px-3 py-1 rounded-full text-[11px] font-metropolis font-semibold uppercase tracking-wider shadow-md ${member.badgeClass}`}
      >
        {member.role}
      </span>

      <a
        href={member.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${member.name} LinkedIn`}
        className="w-8 h-8 rounded-full bg-primary/90 hover:bg-primary text-white border border-white/30 flex items-center justify-center shadow-md transition-colors duration-200"
      >
        <FaLinkedin className="text-sm" />
      </a>
    </div>

    {/* Compact Floating White Glass Info Dock at Bottom (keeps portrait clear above) */}
    <div className="relative z-10 mt-auto mx-2.5 mb-2.5 p-3.5 rounded-xl bg-white/75 backdrop-blur-md border border-white/70 shadow-lg">
      <div className="flex items-baseline justify-between gap-2 mb-1">
        <h3 className="text-lg sm:text-xl font-enigma text-secondary group-hover:text-primary transition-colors duration-200">
          {member.name}
        </h3>
        <span className="text-[11px] font-metropolis font-semibold text-primary/60">
          {member.id}
        </span>
      </div>

      <p className="text-gray-700 font-metropolis text-xs leading-relaxed mb-2.5 line-clamp-2">
        {member.description}
      </p>

      {/* Expertise Pills */}
      <div className="flex flex-wrap gap-1 mb-2.5">
        {member.focus.map((tag) => (
          <span
            key={tag}
            className="px-2 py-0.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-metropolis font-medium"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* LinkedIn CTA */}
      <a
        href={member.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        className="w-full inline-flex items-center justify-between px-3 py-2 rounded-lg bg-primary/10 hover:bg-primary border border-primary/20 hover:border-primary text-primary hover:text-white font-metropolis font-semibold text-xs transition-colors duration-200 group/btn"
      >
        <span className="inline-flex items-center gap-2">
          <FaLinkedin className="text-sm" />
          <span>Connect on LinkedIn</span>
        </span>
        <FaArrowRight className="text-[10px] transform group-hover/btn:translate-x-1 transition-transform duration-200" />
      </a>
    </div>
  </div>
))

MemberCard.displayName = 'MemberCard'

const MARQUEE_ITEMS = [...TEAM_MEMBERS, ...TEAM_MEMBERS]
const GLIDE_SPEED_PX_PER_SEC = 34
const IDLE_RESUME_DELAY_MS = 3000

const FoundingTeam = () => {
  const viewportRef = useRef(null)
  const trackRef = useRef(null)
  const offsetRef = useRef(0)
  const singleSetWidthRef = useRef(0)
  const idleTimerRef = useRef(null)
  const dragStateRef = useRef({
    active: false,
    startX: 0,
    startY: 0,
    startOffset: 0,
    moved: false,
  })

  const [isAutoGlide, setIsAutoGlide] = useState(true)
  const [activeMember, setActiveMember] = useState(0)

  const clearIdleTimer = useCallback(() => {
    if (idleTimerRef.current) {
      clearTimeout(idleTimerRef.current)
      idleTimerRef.current = null
    }
  }, [])

  const pauseAndScheduleResume = useCallback(() => {
    setIsAutoGlide(false)
    clearIdleTimer()
    idleTimerRef.current = setTimeout(() => {
      setIsAutoGlide(true)
    }, IDLE_RESUME_DELAY_MS)
  }, [clearIdleTimer])

  useEffect(() => clearIdleTimer, [clearIdleTimer])

  const measureWidth = useCallback(() => {
    const track = trackRef.current
    if (!track) return
    singleSetWidthRef.current = track.scrollWidth / 2
  }, [])

  useEffect(() => {
    measureWidth()
    window.addEventListener('resize', measureWidth, { passive: true })
    return () => window.removeEventListener('resize', measureWidth)
  }, [measureWidth])

  const applyTransform = useCallback((px, animate = false) => {
    const track = trackRef.current
    if (!track) return
    track.style.transition = animate
      ? 'transform 480ms cubic-bezier(0.22, 1, 0.36, 1)'
      : 'none'
    track.style.transform = `translate3d(${-px}px, 0, 0)`
  }, [])

  const wrapOffset = useCallback((rawPx) => {
    const setWidth = singleSetWidthRef.current
    if (setWidth <= 0) return 0
    let wrapped = rawPx % setWidth
    if (wrapped < 0) wrapped += setWidth
    return wrapped
  }, [])

  // Constant slow continuous glide until user interacts
  useEffect(() => {
    if (!isAutoGlide) return undefined

    let rafId = null
    let lastTime = performance.now()

    const tick = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000)
      lastTime = now

      const setWidth = singleSetWidthRef.current
      if (setWidth > 0 && !dragStateRef.current.active) {
        const next = wrapOffset(offsetRef.current + GLIDE_SPEED_PX_PER_SEC * dt)
        offsetRef.current = next
        applyTransform(next, false)
      }
      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [isAutoGlide, applyTransform, wrapOffset])

  const jumpToMember = useCallback(
    (index) => {
      pauseAndScheduleResume()
      const track = trackRef.current
      if (!track || !track.children.length) return

      const normalized = (index + TEAM_MEMBERS.length) % TEAM_MEMBERS.length
      const cardWidth = track.children[0].offsetWidth
      const targetOffset = normalized * cardWidth

      offsetRef.current = targetOffset
      setActiveMember(normalized)
      requestAnimationFrame(() => applyTransform(targetOffset, true))
    },
    [applyTransform, pauseAndScheduleResume]
  )

  const stepManual = useCallback(
    (direction) => {
      pauseAndScheduleResume()
      const track = trackRef.current
      if (!track || !track.children.length) return

      const cardWidth = track.children[0].offsetWidth
      const currentNearest = Math.round(offsetRef.current / cardWidth) % TEAM_MEMBERS.length
      const nextIndex = (currentNearest + direction + TEAM_MEMBERS.length) % TEAM_MEMBERS.length
      const targetOffset = nextIndex * cardWidth

      offsetRef.current = targetOffset
      setActiveMember(nextIndex)
      requestAnimationFrame(() => applyTransform(targetOffset, true))
    },
    [applyTransform, pauseAndScheduleResume]
  )

  // Support two-finger horizontal trackpad / Shift+wheel sliding
  useEffect(() => {
    const viewport = viewportRef.current
    if (!viewport) return undefined

    const onWheel = (e) => {
      const horizontalDelta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.shiftKey ? e.deltaY : 0
      if (Math.abs(horizontalDelta) < 2) return

      e.preventDefault()
      pauseAndScheduleResume()

      const next = wrapOffset(offsetRef.current + horizontalDelta)
      offsetRef.current = next
      applyTransform(next, false)

      if (trackRef.current?.children.length) {
        const cardWidth = trackRef.current.children[0].offsetWidth
        setActiveMember(Math.round(next / cardWidth) % TEAM_MEMBERS.length)
      }
    }

    viewport.addEventListener('wheel', onWheel, { passive: false })
    return () => viewport.removeEventListener('wheel', onWheel)
  }, [applyTransform, wrapOffset, pauseAndScheduleResume])

  const handlePointerDown = (e) => {
    if (e.target.closest('a, button')) return
    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      startOffset: offsetRef.current,
      moved: false,
    }
  }

  const handlePointerMove = (e) => {
    const drag = dragStateRef.current
    if (!drag.active) return

    const dx = e.clientX - drag.startX
    const dy = e.clientY - drag.startY

    if (!drag.moved) {
      if (Math.abs(dx) > 6 && Math.abs(dx) >= Math.abs(dy)) {
        drag.moved = true
        setIsAutoGlide(false)
        clearIdleTimer()
        try {
          e.currentTarget.setPointerCapture(e.pointerId)
        } catch {
          // ignore if pointer capture is unsupported
        }
      } else if (Math.abs(dy) > 10) {
        drag.active = false
        return
      } else {
        return
      }
    }

    const next = wrapOffset(drag.startOffset - dx)
    offsetRef.current = next
    applyTransform(next, false)
  }

  const handlePointerUp = (e) => {
    const drag = dragStateRef.current
    if (!drag.active) return

    if (drag.moved && trackRef.current?.children.length) {
      const cardWidth = trackRef.current.children[0].offsetWidth
      const nearest = Math.round(offsetRef.current / cardWidth) % TEAM_MEMBERS.length
      setActiveMember(nearest)
      pauseAndScheduleResume()
      try {
        e.currentTarget.releasePointerCapture(e.pointerId)
      } catch {
        // ignore if not captured
      }
    }
    drag.active = false
  }

  return (
    <section
      id="founding-team"
      className="py-14 md:py-16 bg-gradient-to-b from-primary/10 via-[#faf8ff] to-white relative overflow-hidden scroll-mt-20"
    >
      {/* Lightweight radial ambient glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 12% 20%, rgba(93, 24, 236, 0.08), transparent 40%), radial-gradient(circle at 88% 80%, rgba(168, 85, 247, 0.08), transparent 40%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold uppercase tracking-wider mb-3">
            <span className="w-2 h-2 rounded-full bg-primary" />
            Our People
          </div>

          <h2 className="text-3xl md:text-4xl font-enigma text-secondary mb-3">
            Meet the <span className="text-primary">Founding &amp; Core Team</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-transparent via-primary to-transparent mx-auto mb-3" />
          <p className="text-sm sm:text-base text-gray-600 font-metropolis max-w-2xl mx-auto">
            The leadership and engineers building SHADE to transform daily student commuting.
          </p>
        </motion.div>

        {/* Continuous Marquee / Interactive Slider */}
        <div className="relative max-w-6xl mx-auto md:px-10 mb-12">
          {/* Desktop Left/Right Arrows */}
          <button
            type="button"
            onClick={() => stepManual(-1)}
            aria-label="Previous team member"
            className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white border border-primary/20 text-primary hover:bg-primary hover:text-white items-center justify-center shadow-lg transition-colors duration-200 cursor-pointer"
          >
            <FaChevronLeft size={14} />
          </button>

          <button
            type="button"
            onClick={() => stepManual(1)}
            aria-label="Next team member"
            className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white border border-primary/20 text-primary hover:bg-primary hover:text-white items-center justify-center shadow-lg transition-colors duration-200 cursor-pointer"
          >
            <FaChevronRight size={14} />
          </button>

          {/* Clipped Viewport */}
          <div
            ref={viewportRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className="relative overflow-hidden py-2 cursor-grab active:cursor-grabbing touch-pan-y"
          >
            <div
              ref={trackRef}
              className="flex will-change-transform"
            >
              {MARQUEE_ITEMS.map((member, idx) => (
                <div
                  key={`${member.name}-${idx}`}
                  className="px-2.5 flex-shrink-0 w-[85%] sm:w-1/2 lg:w-1/3"
                >
                  <MemberCard member={member} />
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Slide & Member Dock */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => stepManual(-1)}
              aria-label="Slide left"
              className="w-8 h-8 rounded-full bg-white border border-primary/20 text-primary hover:bg-primary hover:text-white flex items-center justify-center shadow-sm transition-colors duration-200 cursor-pointer"
            >
              <FaChevronLeft size={12} />
            </button>

            <div className="flex flex-wrap items-center justify-center gap-1.5 bg-white px-2.5 py-1.5 rounded-full border border-primary/15 shadow-sm">
              {TEAM_MEMBERS.map((member, idx) => {
                const isSelected = !isAutoGlide && activeMember === idx
                return (
                  <button
                    key={member.name}
                    type="button"
                    onClick={() => jumpToMember(idx)}
                    className={`inline-flex items-center gap-2 pl-1 pr-3 py-1 rounded-full text-xs font-metropolis font-medium transition-colors duration-200 cursor-pointer ${
                      isSelected
                        ? 'bg-primary text-white shadow-sm'
                        : 'text-secondary hover:bg-primary/10 hover:text-primary'
                    }`}
                  >
                    <img
                      src={member.photo}
                      alt={member.name}
                      className="w-5 h-5 rounded-full object-cover object-top"
                    />
                    <span className="hidden sm:inline">{member.name}</span>
                  </button>
                )
              })}
            </div>

            <button
              type="button"
              onClick={() => stepManual(1)}
              aria-label="Slide right"
              className="w-8 h-8 rounded-full bg-white border border-primary/20 text-primary hover:bg-primary hover:text-white flex items-center justify-center shadow-sm transition-colors duration-200 cursor-pointer"
            >
              <FaChevronRight size={12} />
            </button>
          </div>
        </div>

        {/* Corporate Identity & Official Details Banner */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-6xl mx-auto rounded-3xl p-8 md:p-10 bg-gradient-to-br from-[#19112b] via-[#271649] to-[#3f1684] text-white shadow-2xl relative overflow-hidden border border-white/10"
        >
          <div className="relative z-10">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8 pb-6 border-b border-white/15">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-metropolis font-semibold uppercase tracking-widest text-purple-200 mb-2">
                  <FaShieldAlt className="text-purple-300" />
                  <span>Registered Entity</span>
                </div>
                <h3 className="text-2xl md:text-3xl font-enigma text-white">
                  Company Information
                </h3>
              </div>
              <p className="text-purple-200/90 font-metropolis text-sm max-w-md">
                Official corporate details and direct communication channels for SHADE.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {COMPANY_DETAILS.map((item) => (
                <div
                  key={item.label}
                  className="flex items-start gap-3.5 p-4 rounded-2xl bg-white/10 border border-white/15 hover:bg-white/15 hover:border-white/30 transition-colors duration-200"
                >
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-purple-500 flex items-center justify-center text-white flex-shrink-0 shadow-md">
                    <item.icon size={16} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-metropolis font-semibold uppercase tracking-wider text-purple-200/80 mb-1">
                      {item.label}
                    </p>
                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.href.startsWith('http') ? '_blank' : undefined}
                        rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="text-sm md:text-base font-metropolis font-medium text-white hover:text-purple-200 hover:underline break-all"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-sm md:text-base font-metropolis font-medium text-white break-words">
                        {item.value}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default FoundingTeam
