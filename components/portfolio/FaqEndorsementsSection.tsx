"use client"

import { useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { ArrowDownRight, Plus, Quote } from "lucide-react"
import { ENDORSEMENTS, FAQ_ITEMS } from "@/lib/portfolio-data"
import { ease, spring, viewportOnce } from "@/lib/motion"
import { cn } from "@/lib/utils"

export default function FaqEndorsementsSection() {
  const prefersReducedMotion = useReducedMotion()
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null)

  const handleToggle = (id: string) => {
    setOpenId((current) => (current === id ? null : id))
  }

  return (
    <section
      aria-labelledby="faq-heading"
      className="py-24 sm:py-32 border-t border-[var(--border-subtle)] bg-transparent relative"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Part A — Editorial FAQ Accordion */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Asymmetric Editorial Header Column */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOnce}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.55,
              ease: ease.editorial,
            }}
            className="lg:col-span-4 lg:sticky lg:top-28"
          >
            <p className="font-mono text-xs tracking-[0.2em] uppercase text-[var(--accent-primary)] mb-4">
              // Engineering FAQ
            </p>
            <h2
              id="faq-heading"
              className="text-4xl sm:text-5xl font-medium tracking-[-0.025em] leading-[1.06] text-[var(--text-primary)]"
            >
              Frequently Asked{" "}
              <span className="font-serif italic font-normal text-[var(--text-primary)] serif-luminance">
                Questions
              </span>
            </h2>
            <p className="mt-5 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)] max-w-sm">
              Direct answers on domain focus, availability for internships and
              engineering roles, and how to verify credentials.
            </p>

            <a
              href="#contact"
              className="mt-7 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent-primary)] hover:text-[var(--text-primary)] transition-colors group"
            >
              <span>Have a specific inquiry</span>
              <ArrowDownRight
                className="w-4 h-4 group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform"
                aria-hidden="true"
              />
            </a>
          </motion.div>

          {/* Hairline-Separated Expandable Rows */}
          <div className="lg:col-span-8 border-y border-[var(--border-subtle)] divide-y divide-[var(--border-subtle)]">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openId === item.id
              const panelId = `faq-panel-${item.id}`
              const triggerId = `faq-trigger-${item.id}`

              return (
                <div key={item.id} className="group">
                  <h3>
                    <button
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => handleToggle(item.id)}
                      className="w-full py-6 sm:py-7 flex items-center justify-between gap-5 sm:gap-8 text-left cursor-pointer rounded-lg focus-visible:outline-2 focus-visible:outline-[var(--accent-primary)] focus-visible:outline-offset-2"
                    >
                      <span className="flex items-baseline gap-4 sm:gap-5 min-w-0">
                        <span className="font-mono text-xs text-[var(--text-muted)] tabular-nums shrink-0">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span
                          className={cn(
                            "text-lg sm:text-xl font-medium tracking-[-0.015em] leading-snug transition-colors",
                            isOpen
                              ? "text-[var(--text-primary)]"
                              : "text-[var(--text-primary)]/90 group-hover:text-[var(--accent-primary)]"
                          )}
                        >
                          {item.question}
                        </span>
                      </span>

                      <span
                        aria-hidden="true"
                        className={cn(
                          "w-10 h-10 rounded-full border shrink-0 flex items-center justify-center transition-colors duration-300",
                          isOpen
                            ? "border-[var(--accent-primary)] bg-[var(--accent-primary)]/14 text-[var(--accent-primary)]"
                            : "border-[var(--border-strong)] bg-[var(--bg-surface)]/45 text-[var(--text-secondary)] group-hover:border-[var(--accent-primary)] group-hover:text-[var(--accent-primary)]"
                        )}
                      >
                        <motion.span
                          animate={{ rotate: isOpen ? 45 : 0 }}
                          transition={
                            prefersReducedMotion ? { duration: 0 } : spring.micro
                          }
                          className="inline-flex items-center justify-center"
                        >
                          <Plus className="w-4 h-4" strokeWidth={1.75} />
                        </motion.span>
                      </span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={triggerId}
                        initial={
                          prefersReducedMotion
                            ? { opacity: 1, height: "auto" }
                            : { opacity: 0, height: 0 }
                        }
                        animate={{ opacity: 1, height: "auto" }}
                        exit={
                          prefersReducedMotion
                            ? { opacity: 0, height: 0 }
                            : { opacity: 0, height: 0 }
                        }
                        transition={{
                          duration: prefersReducedMotion ? 0 : 0.32,
                          ease: ease.editorial,
                        }}
                        className="overflow-hidden"
                      >
                        <div className="pb-7 pl-0 sm:pl-10 pr-2 sm:pr-14">
                          <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)] max-w-[64ch]">
                            {item.answer}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </div>

        {/* Part B — Academic Mentor & Project Team Endorsements */}
        {ENDORSEMENTS.length > 0 && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOnce}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.5,
              ease: ease.editorial,
            }}
            className="mt-24 pt-16 border-t border-[var(--border-subtle)]"
          >
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
              <div className="max-w-2xl">
                <p className="font-mono text-xs tracking-[0.2em] uppercase text-[var(--accent-primary)] mb-3.5">
                  // Endorsements
                </p>
                <h3 className="text-3xl sm:text-4xl font-medium tracking-[-0.025em] leading-[1.08] text-[var(--text-primary)]">
                  Mentor &amp; Team{" "}
                  <span className="font-serif italic font-normal text-[var(--text-primary)] serif-luminance">
                    Recommendations
                  </span>
                </h3>
              </div>

              <p className="text-sm sm:text-[15px] leading-relaxed text-[var(--text-secondary)] max-w-md lg:text-right">
                Direct feedback from academic mentorship and cross-functional
                university engineering teams.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {ENDORSEMENTS.map((item) => (
                <article
                  key={item.id}
                  className="group relative rounded-2xl border border-[var(--border-subtle)] hover:border-[var(--border-accent)] bg-[var(--bg-surface)]/80 [.light_&]:bg-[var(--bg-surface)] p-7 sm:p-8 flex flex-col justify-between gap-7 transition-colors duration-300 shadow-[0_18px_48px_rgba(0,0,0,0.32),inset_0_1px_0_rgba(240,244,242,0.04)] [.light_&]:shadow-[0_14px_36px_rgba(11,19,17,0.06)]"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[var(--accent-primary)]/40 to-transparent opacity-60 group-hover:opacity-100 transition-opacity"
                  />

                  <div className="flex flex-col gap-5">
                    <div className="flex items-center justify-between gap-3">
                      <span className="w-10 h-10 rounded-xl bg-[var(--accent-deep)]/45 border border-[var(--border-accent)] text-[var(--accent-primary)] flex items-center justify-center shrink-0">
                        <Quote
                          className="w-4 h-4"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      </span>

                      <span className="px-2.5 py-1 rounded-md bg-[var(--bg-elevated)] border border-[var(--border-subtle)] font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-secondary)] text-right">
                        {item.context}
                      </span>
                    </div>

                    <blockquote className="text-[15px] sm:text-base leading-[1.72] text-[var(--text-primary)]/92">
                      &ldquo;{item.quote}&rdquo;
                    </blockquote>
                  </div>

                  <div className="pt-5 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                    <div>
                      <p className="text-base font-semibold text-[var(--text-primary)] tracking-[-0.01em]">
                        {item.name}
                      </p>
                      <p className="text-xs sm:text-[13px] text-[var(--text-secondary)] mt-0.5">
                        {item.role}
                      </p>
                    </div>
                    <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--accent-primary)]">
                      {item.organization}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  )
}
