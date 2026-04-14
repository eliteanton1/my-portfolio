"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Terminal, Send, Code2, Bot, ExternalLink, Server, Cpu, Layers, CheckCircle2, Mail, ArrowRight, Globe } from "lucide-react";
import { FormEvent, useState } from "react";

// Единая конфигурация всех ссылок проекта
const CONFIG = {
  github: "https://github.com/eliteanton1",
  email: "mailto:eliteanton.dev@gmail.com",
  projects: {
    ecommerce: {
      demo: "#", 
      github: "https://github.com/eliteanton1/ecommerce-platform"
    },
    bot: {
      demo: "#", 
      github: "https://github.com/eliteanton1/advanced-notification-bot"
    }
  }
};

const GithubIcon = ({ className }: { className?: string }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A4.8 4.8 0 0 0 9 18v4"></path>
  </svg>
);

const dict = {
  en: {
    nav: { available: "AVAILABLE FOR FREELANCE" },
    hero: {
      title1: "Engineering ", titleGradient: "Digital", title2: " Experiences",
      desc: "I build high-performance web applications and intelligent automation bots. Bridging the gap between beautiful UI and complex backend logic.",
      btnContact: "Contact Me", btnWork: "View Work"
    },
    stack: {
      titleNum: "01.", title: "Technical Arsenal", frontend: "Frontend & Web", backend: "Backend & Automation", sys: "System Environment"
    },
    projects: {
      titleNum: "02.", title: "Featured Work", archive: "View full archive",
      p1_title: "E-Commerce Platform & Gateway",
      p1_desc: "Full-stack e-commerce solution featuring secure payment gateway integration and automated order tracking. Built for high conversion rates and seamless user experience under high load.",
      p2_title: "Advanced Notification Ecosystem",
      p2_desc: "Intelligent Telegram bot infrastructure for real-time business alerts and customer interactions. Handles complex asynchronous tasks and external API webhooks autonomously."
    },
    mindset: {
      titleNum: "03.", title: "Engineering Mindset",
      p1: "I am a full-stack engineer focused on high-performance web applications and robust automation systems. My workflow bridges the gap between modern frontend aesthetics and complex backend architectures.",
      p2: "Beyond standard web development, I have a deep passion for Linux-based environments and systems programming (C/C++, Rust). This low-level understanding allows me to write highly optimized, secure, and maintainable code.",
      p3: "I specialize in building complete digital ecosystems — from secure e-commerce platforms with integrated payment gateways to sophisticated, multi-threaded bots in Kotlin and Python.",
      w1_title: "System Architecture", w1_desc: "Designing scalable solutions from the ground up, utilizing Linux-first methodologies and maintaining a deep understanding of resource management and hardware performance.",
      w2_title: "Backend & Bots", w2_desc: "Building resilient microservices and complex asynchronous bots. Deep expertise in secure payment gateway integrations and seamless webhooks handling.",
      w3_title: "Interactive UI/UX", w3_desc: "Delivering pixel-perfect, hardware-accelerated interfaces with Next.js and Framer Motion, strictly applying glassmorphism and modern tech-aesthetics."
    },
    contact: {
      title1: "Ready to ", titleGradient: "Scale", title2: "?",
      desc: "Whether you need a complex automation bot, a secure payment gateway, or a high-performance web platform, I am available for freelance opportunities.",
      namePlaceholder: "Name / Company", contactPlaceholder: "Email / Telegram / Phone", messagePlaceholder: "Project details...",
      btnSend: "Send Request", btnSending: "Sending...", successTitle: "Message Received", successDesc: "I'll get back to you shortly.", errorDesc: "Something went wrong. Try again."
    },
    footer: { rights: "Elite Engineering. All rights reserved." }
  },
  ru: {
    nav: { available: "ОТКРЫТ ДЛЯ ПРОЕКТОВ" },
    hero: {
      title1: "Создаю ", titleGradient: "Цифровые", title2: " Решения",
      desc: "Разрабатываю высокопроизводительные веб-приложения и умных ботов для автоматизации. Объединяю красивый UI и сложную backend-логику.",
      btnContact: "Связаться", btnWork: "Смотреть работы"
    },
    stack: {
      titleNum: "01.", title: "Технический арсенал", frontend: "Frontend & Web", backend: "Backend & Автоматизация", sys: "Системное окружение"
    },
    projects: {
      titleNum: "02.", title: "Избранные проекты", archive: "Смотреть весь архив",
      p1_title: "E-Commerce Платформа и Платежи",
      p1_desc: "Full-stack e-commerce решение с безопасной интеграцией платежных шлюзов и автоматическим отслеживанием заказов. Создано для высокой конверсии и бесперебойной работы под нагрузкой.",
      p2_title: "Продвинутая Экосистема Уведомлений",
      p2_desc: "Инфраструктура Telegram-ботов для бизнес-оповещений в реальном времени и взаимодействия с клиентами. Автономно обрабатывает сложные асинхронные задачи и вебхуки внешних API."
    },
    mindset: {
      titleNum: "03.", title: "Инженерный подход",
      p1: "Я full-stack разработчик, сфокусированный на высокопроизводительных веб-приложениях и надежных системах автоматизации. Мой рабочий процесс стирает грань между современной эстетикой фронтенда и сложной архитектурой бэкенда.",
      p2: "Помимо стандартной веб-разработки, я глубоко увлечен Linux-окружением и системным программированием (C/C++, Rust). Понимание низкоуровневых процессов позволяет мне писать максимально оптимизированный, безопасный и поддерживаемый код.",
      p3: "Я специализируюсь на создании полноценных цифровых экосистем — от безопасных e-commerce платформ с платежными шлюзами до сложных многопоточных ботов на Kotlin и Python.",
      w1_title: "Системная архитектура", w1_desc: "Проектирование масштабируемых решений с нуля с использованием Linux-first методологий и глубоким пониманием управления ресурсами и производительности железа.",
      w2_title: "Backend и Боты", w2_desc: "Создание отказоустойчивых микросервисов и сложных асинхронных ботов. Глубокая экспертиза в интеграции платежных систем и обработке вебхуков.",
      w3_title: "Интерактивный UI/UX", w3_desc: "Разработка pixel-perfect интерфейсов с аппаратным ускорением на Next.js и Framer Motion, со строгим применением глассморфизма и современной тех-эстетики."
    },
    contact: {
      title1: "Готовы к ", titleGradient: "Масштабу", title2: "?",
      desc: "Нужен ли вам сложный бот для автоматизации, надежный платежный шлюз или высокопроизводительная веб-платформа — я открыт для freelance-сотрудничества.",
      namePlaceholder: "Имя / Компания", contactPlaceholder: "Email / Telegram / Телефон", messagePlaceholder: "Детали проекта...",
      btnSend: "Отправить заявку", btnSending: "Отправка...", successTitle: "Заявка получена", successDesc: "Я свяжусь с вами в ближайшее время.", errorDesc: "Произошла ошибка. Попробуйте еще раз."
    },
    footer: { rights: "Elite Engineering. Все права защищены." }
  }
};

export default function Home() {
  const [lang, setLang] = useState<'en' | 'ru'>('en');
  const [formData, setFormData] = useState({ name: '', contact: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState(false);

  const t = dict[lang];

  const handleContact = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg(false);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setIsSubmitted(true);
        setFormData({ name: '', contact: '', message: '' });
      } else {
        setErrorMsg(true);
      }
    } catch (error) {
      console.error(error);
      setErrorMsg(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const techStack = [
    {
      category: t.stack.frontend, icon: <Layers className="w-6 h-6 text-[#00f0ff]" />,
      skills: ["Next.js 15", "React", "TypeScript", "Tailwind CSS 4.0", "Framer Motion"],
      borderColor: "border-[#00f0ff]/30", glowColor: "group-hover:shadow-[0_0_20px_rgba(0,240,255,0.2)]"
    },
    {
      category: t.stack.backend, icon: <Bot className="w-6 h-6 text-[#b026ff]" />,
      skills: ["Kotlin", "kotlin-telegram-bot", "Python", "aiogram 3.x", "Payment APIs"],
      borderColor: "border-[#b026ff]/30", glowColor: "group-hover:shadow-[0_0_20px_rgba(176,38,255,0.2)]"
    },
    {
      category: t.stack.sys, icon: <Terminal className="w-6 h-6 text-white" />,
      skills: ["Linux (Manjaro)", "i3wm", "C/C++ & Rust", "IntelliJ IDEA", "Git"],
      borderColor: "border-white/30", glowColor: "group-hover:shadow-[0_0_20px_rgba(255,255,255,0.2)]"
    }
  ];

  const projects = [
    { 
      title: t.projects.p1_title, description: t.projects.p1_desc, tech: ["Next.js 15", "TypeScript", "Payment API", "Tailwind CSS"], 
      link: CONFIG.projects.ecommerce.demo, github: CONFIG.projects.ecommerce.github, accent: "#00f0ff" 
    },
    { 
      title: t.projects.p2_title, description: t.projects.p2_desc, tech: ["Python", "aiogram 3.x", "Kotlin", "Webhooks"], 
      link: CONFIG.projects.bot.demo, github: CONFIG.projects.bot.github, accent: "#b026ff" 
    }
  ];

  const workflows = [
    { step: "01", title: t.mindset.w1_title, description: t.mindset.w1_desc },
    { step: "02", title: t.mindset.w2_title, description: t.mindset.w2_desc },
    { step: "03", title: t.mindset.w3_title, description: t.mindset.w3_desc }
  ];

  return (
    <main className="min-h-screen bg-[#0a0a0a] relative selection:bg-[#00f0ff] selection:text-black font-mono">
      
      <div className="fixed top-6 right-6 z-50 flex items-center gap-2 glass-panel px-3 py-1.5 rounded-full border border-white/10">
        <Globe className="w-4 h-4 text-gray-400" />
        <button onClick={() => setLang('en')} className={`text-sm font-bold tracking-widest transition-colors ${lang === 'en' ? 'text-[#00f0ff]' : 'text-gray-500 hover:text-gray-300'}`}>EN</button>
        <span className="text-gray-700">/</span>
        <button onClick={() => setLang('ru')} className={`text-sm font-bold tracking-widest transition-colors ${lang === 'ru' ? 'text-[#b026ff]' : 'text-gray-500 hover:text-gray-300'}`}>RU</button>
      </div>

      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[#00f0ff] rounded-full mix-blend-screen filter blur-[200px] opacity-10 animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-[#b026ff] rounded-full mix-blend-screen filter blur-[200px] opacity-10 animate-pulse" style={{ animationDelay: "2s" }} />
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={lang} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }} transition={{ duration: 0.4, ease: "easeInOut" }} className="w-full flex flex-col items-center relative z-10">
          
          <section className="w-full min-h-screen flex flex-col items-center justify-center px-6 pt-20 pb-32">
            <div className="w-full max-w-5xl mx-auto flex flex-col items-center text-center">
              <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: "easeOut" }} className="flex items-center gap-2 px-4 py-2 rounded-full glass-panel mb-8">
                <span className="relative flex h-3 w-3"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00f0ff] opacity-75"></span><span className="relative inline-flex rounded-full h-3 w-3 bg-[#00f0ff]"></span></span>
                <span className="text-sm text-gray-300 tracking-wider">{t.nav.available}</span>
              </motion.div>

              <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }} className="text-5xl md:text-7xl font-bold mb-6 tracking-tight leading-tight font-sans">
                {t.hero.title1} <span className="text-gradient">{t.hero.titleGradient}</span> <br className="hidden md:block" />{t.hero.title2}
              </motion.h1>

              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.7, delay: 0.4 }} className="text-gray-400 text-lg md:text-xl max-w-2xl mb-12 leading-relaxed">
                <span className="text-[#00f0ff]">&gt; </span> {t.hero.desc}
              </motion.p>

              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, delay: 0.6 }} className="flex gap-6 mb-12">
                <div className="flex flex-col items-center gap-2 group cursor-default">
                  <div className="p-4 rounded-xl glass-panel group-hover:border-[#00f0ff]/50 transition-colors"><Code2 className="w-6 h-6 text-gray-400 group-hover:text-[#00f0ff] transition-colors" /></div>
                  <span className="text-xs text-gray-500 uppercase tracking-widest group-hover:text-gray-300">Web</span>
                </div>
                <div className="flex flex-col items-center gap-2 group cursor-default">
                  <div className="p-4 rounded-xl glass-panel group-hover:border-[#b026ff]/50 transition-colors"><Bot className="w-6 h-6 text-gray-400 group-hover:text-[#b026ff] transition-colors" /></div>
                  <span className="text-xs text-gray-500 uppercase tracking-widest group-hover:text-gray-300">Bots</span>
                </div>
                <div className="flex flex-col items-center gap-2 group cursor-default">
                  <div className="p-4 rounded-xl glass-panel group-hover:border-white/50 transition-colors"><Server className="w-6 h-6 text-gray-400 group-hover:text-white transition-colors" /></div>
                  <span className="text-xs text-gray-500 uppercase tracking-widest group-hover:text-gray-300">Sys</span>
                </div>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.8 }} className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto font-sans">
                <button onClick={() => document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth' })} className="group relative px-8 py-4 bg-transparent border border-[#00f0ff] text-[#00f0ff] font-bold uppercase tracking-widest flex items-center justify-center gap-3 overflow-hidden neon-glow-cyan">
                  <div className="absolute inset-0 bg-[#00f0ff] transform scale-x-0 origin-left transition-transform duration-300 ease-out group-hover:scale-x-100 z-0"></div>
                  <span className="relative z-10 group-hover:text-black transition-colors duration-300">{t.hero.btnContact}</span>
                  <Send className="w-5 h-5 relative z-10 group-hover:text-black transition-colors duration-300" />
                </button>
                <button onClick={() => document.getElementById('featured-projects')?.scrollIntoView({ behavior: 'smooth' })} className="px-8 py-4 glass-panel text-white hover:bg-white/5 transition-colors uppercase tracking-widest font-bold border border-transparent hover:border-white/20">
                  {t.hero.btnWork}
                </button>
              </motion.div>
            </div>
          </section>

          <section className="w-full py-24 px-6 border-t border-white/5 bg-[#0a0a0a]/50">
            <div className="max-w-6xl mx-auto">
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-16">
                <h2 className="text-3xl md:text-4xl font-bold mb-4 font-sans text-white"><span className="text-[#00f0ff]">{t.stack.titleNum}</span> {t.stack.title}</h2>
                <div className="w-24 h-1 bg-gradient-to-r from-[#00f0ff] to-transparent"></div>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {techStack.map((stack, index) => (
                  <motion.div key={index} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.2 }} className={`group glass-panel p-8 rounded-2xl border ${stack.borderColor} transition-all duration-300 hover:-translate-y-2 ${stack.glowColor}`}>
                    <div className="mb-6 bg-white/5 w-14 h-14 rounded-xl flex items-center justify-center border border-white/10 group-hover:border-white/30 transition-colors">{stack.icon}</div>
                    <h3 className="text-xl font-bold mb-6 text-white font-sans">{stack.category}</h3>
                    <ul className="space-y-3">
                      {stack.skills.map((skill, i) => (
                        <li key={i} className="flex items-center text-gray-400 group-hover:text-gray-300 transition-colors"><span className="mr-3 text-[#00f0ff] opacity-50">&gt;</span>{skill}</li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          <section id="featured-projects" className="w-full py-24 px-6 border-t border-white/5">
            <div className="max-w-6xl mx-auto">
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                  <h2 className="text-3xl md:text-4xl font-bold mb-4 font-sans text-white"><span className="text-[#b026ff]">{t.projects.titleNum}</span> {t.projects.title}</h2>
                  <div className="w-24 h-1 bg-gradient-to-r from-[#b026ff] to-transparent"></div>
                </div>
                <a href={`${CONFIG.github}?tab=repositories`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
                  <GithubIcon className="w-5 h-5" /><span>{t.projects.archive}</span>
                </a>
              </motion.div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {projects.map((project, index) => (
                  <motion.div key={index} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: index * 0.2 }} className="group relative glass-panel p-1 rounded-2xl overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <div className="relative bg-[#0a0a0a]/80 backdrop-blur-xl p-8 rounded-xl h-full border border-white/5 group-hover:border-white/10 transition-colors flex flex-col">
                      <div className="flex justify-between items-start mb-6">
                        <Cpu className="w-10 h-10" style={{ color: project.accent }} />
                        <div className="flex gap-4">
                          <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-white transition-colors"><GithubIcon className="w-6 h-6" /></a>
                          <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-white transition-colors"><ExternalLink className="w-6 h-6" /></a>
                        </div>
                      </div>
                      <h3 className="text-2xl font-bold mb-4 text-white font-sans group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-500 transition-all">{project.title}</h3>
                      <p className="text-gray-400 mb-8 leading-relaxed flex-grow">{project.description}</p>
                      <div className="flex flex-wrap gap-3 mt-auto">
                        {project.tech.map((tech, i) => (<span key={i} className="px-3 py-1 text-xs text-gray-300 bg-white/5 rounded-full border border-white/10">{tech}</span>))}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          <section className="w-full py-24 px-6 border-t border-white/5 bg-[#0a0a0a]/50">
            <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-16">
              <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="lg:w-1/2">
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white font-sans"><span className="text-[#00f0ff]">{t.mindset.titleNum}</span> {t.mindset.title}</h2>
                <div className="w-24 h-1 bg-gradient-to-r from-[#00f0ff] to-transparent mb-8"></div>
                <p className="text-gray-400 text-lg leading-relaxed mb-6">{t.mindset.p1}</p>
                <p className="text-gray-400 text-lg leading-relaxed mb-6">{t.mindset.p2}</p>
                <p className="text-gray-400 text-lg leading-relaxed">{t.mindset.p3}</p>
              </motion.div>

              <div className="lg:w-1/2 flex flex-col justify-center space-y-8">
                {workflows.map((item, index) => (
                  <motion.div key={index} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.2 }} className="flex gap-6 group">
                    <div className="flex-shrink-0 mt-1"><span className="text-[#00f0ff] font-bold text-xl opacity-50 group-hover:opacity-100 transition-opacity">{item.step}</span></div>
                    <div>
                      <h3 className="text-xl font-bold text-white mb-2 font-sans">{item.title}</h3>
                      <p className="text-gray-500 group-hover:text-gray-300 transition-colors leading-relaxed">{item.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          <section id="contact-form" className="w-full py-32 px-6 border-t border-white/5">
            <div className="max-w-4xl mx-auto text-center">
              <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="glass-panel p-10 md:p-16 rounded-3xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-[#b026ff] rounded-full mix-blend-screen filter blur-[100px] opacity-20 pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#00f0ff] rounded-full mix-blend-screen filter blur-[100px] opacity-20 pointer-events-none" />

                <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white relative z-10 font-sans">
                  {t.contact.title1} <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00f0ff] to-[#b026ff]">{t.contact.titleGradient}</span>{t.contact.title2}
                </h2>
                <p className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto relative z-10">{t.contact.desc}</p>

                {isSubmitted ? (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center gap-4 relative z-10 text-[#00f0ff]">
                    <CheckCircle2 className="w-16 h-16" />
                    <p className="text-xl font-bold uppercase tracking-widest">{t.contact.successTitle}</p>
                    <p className="text-gray-400 text-sm">{t.contact.successDesc}</p>
                    <button onClick={() => setIsSubmitted(false)} className="mt-4 text-xs text-gray-500 underline hover:text-white">Send another message</button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleContact} className="flex flex-col gap-4 relative z-10 max-w-xl mx-auto">
                    <div className="flex gap-4 flex-col sm:flex-row">
                      <input 
                        type="text" 
                        required 
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        placeholder={t.contact.namePlaceholder} 
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-white placeholder:text-gray-600 focus:outline-none focus:border-[#00f0ff]/50 focus:ring-1 focus:ring-[#00f0ff]/50 transition-all font-sans"
                      />
                      <input 
                        type="text" 
                        required 
                        value={formData.contact}
                        onChange={(e) => setFormData({...formData, contact: e.target.value})}
                        placeholder={t.contact.contactPlaceholder} 
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-white placeholder:text-gray-600 focus:outline-none focus:border-[#00f0ff]/50 focus:ring-1 focus:ring-[#00f0ff]/50 transition-all font-sans"
                      />
                    </div>
                    <textarea 
                      required 
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      placeholder={t.contact.messagePlaceholder} 
                      rows={4}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-white placeholder:text-gray-600 focus:outline-none focus:border-[#b026ff]/50 focus:ring-1 focus:ring-[#b026ff]/50 transition-all resize-none font-sans"
                    ></textarea>
                    
                    {errorMsg && <p className="text-red-400 text-sm text-left">{t.contact.errorDesc}</p>}

                    <button 
                      type="submit" 
                      disabled={isSubmitting}
                      className="group relative w-full py-4 bg-transparent border border-white/20 hover:border-[#00f0ff] text-white font-bold uppercase tracking-widest flex items-center justify-center gap-3 overflow-hidden transition-colors mt-2 font-sans disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-[#00f0ff]/20 to-[#b026ff]/20 transform scale-x-0 origin-left transition-transform duration-500 ease-out group-hover:scale-x-100 z-0"></div>
                      <span className="relative z-10">{isSubmitting ? t.contact.btnSending : t.contact.btnSend}</span>
                      {!isSubmitting && <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />}
                    </button>
                  </form>
                )}
              </motion.div>
            </div>
          </section>

          <footer className="w-full py-8 px-6 border-t border-white/5 text-center flex flex-col md:flex-row items-center justify-between max-w-6xl mx-auto">
            <p className="text-gray-500 text-sm mb-4 md:mb-0">© {new Date().getFullYear()} {t.footer.rights}</p>
            <div className="flex items-center justify-center gap-6">
              <a href={CONFIG.github} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-[#00f0ff] transition-colors flex items-center gap-2 text-sm uppercase tracking-widest font-sans">
                <GithubIcon className="w-5 h-5" /><span>GitHub</span>
              </a>
              <a href={CONFIG.email} className="text-gray-500 hover:text-[#b026ff] transition-colors flex items-center gap-2 text-sm uppercase tracking-widest font-sans">
                <Mail className="w-5 h-5" /><span>Email</span>
              </a>
            </div>
          </footer>
        </motion.div>
      </AnimatePresence>
    </main>
  );
}