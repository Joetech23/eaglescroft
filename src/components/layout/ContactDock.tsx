'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { MessageCircle, X, Phone, Mail, Bot } from 'lucide-react'
import { siteConfig, whatsappLink } from '@/lib/site'
import ChatBot from './ChatBot'
import WhatsAppIcon from '@/components/ui/WhatsAppIcon'

export default function ContactDock() {
  const [open, setOpen] = useState(false)
  const [chat, setChat] = useState(false)

  const actions = [
    { label: 'Chat on WhatsApp', icon: WhatsAppIcon, color: '#25D366', onClick: () => window.open(whatsappLink, '_blank') },
    { label: 'Call us', icon: Phone, color: '#2a3f8f', onClick: () => { window.location.href = `tel:${siteConfig.phoneRaw}` } },
    { label: 'Email us', icon: Mail, color: '#001e60', onClick: () => { window.location.href = `mailto:${siteConfig.email}` } },
    { label: 'AI Assistant', icon: Bot, color: '#2563EB', onClick: () => { setChat(true); setOpen(false) } },
  ]

  return (
    <div className="fixed bottom-5 right-5 z-[130] flex flex-col items-end gap-3 print:hidden">
      <AnimatePresence>
        {chat && <ChatBot onClose={() => setChat(false)} />}
      </AnimatePresence>

      {/* action stack */}
      <AnimatePresence>
        {open && !chat && (
          <motion.div
            initial="hidden" animate="show" exit="hidden"
            variants={{ show: { transition: { staggerChildren: 0.05 } }, hidden: { transition: { staggerChildren: 0.03, staggerDirection: -1 } } }}
            className="flex flex-col items-end gap-2.5"
          >
            {actions.map((a) => {
              const Icon = a.icon
              return (
                <motion.button
                  key={a.label}
                  onClick={a.onClick}
                  variants={{ hidden: { opacity: 0, y: 12, scale: 0.8 }, show: { opacity: 1, y: 0, scale: 1 } }}
                  className="group flex items-center gap-3"
                >
                  <span className="rounded-lg bg-[#000a22] px-3 py-1.5 text-xs font-semibold text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100">
                    {a.label}
                  </span>
                  <span
                    className="flex h-12 w-12 items-center justify-center rounded-full text-white shadow-[0_8px_24px_rgba(0,0,0,0.3)] transition-transform group-hover:scale-110"
                    style={{ background: a.color, color: '#fff' }}
                  >
                    <Icon className="h-[22px] w-[22px]" />
                  </span>
                </motion.button>
              )
            })}
          </motion.div>
        )}
      </AnimatePresence>

      {/* main FAB */}
      {!chat && (
        <motion.button
          onClick={() => setOpen((v) => !v)}
          whileTap={{ scale: 0.92 }}
          aria-label={open ? 'Close contact menu' : 'Open contact menu'}
          className="relative flex h-16 w-16 items-center justify-center rounded-full bg-gold-400 text-white shadow-[0_12px_34px_rgba(37,99,235,0.5)]"
        >
          {!open && (
            <span className="absolute inset-0 animate-ping rounded-full bg-gold-400 opacity-30" />
          )}
          <AnimatePresence mode="wait" initial={false}>
            {open ? (
              <motion.span key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
                <X className="h-7 w-7" />
              </motion.span>
            ) : (
              <motion.span key="c" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}>
                <MessageCircle className="h-7 w-7 fill-navy/10" />
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      )}
    </div>
  )
}
