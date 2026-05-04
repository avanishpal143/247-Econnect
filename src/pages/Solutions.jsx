import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageSquare, Smartphone, Globe, Phone, Mail, FileCheck } from 'lucide-react';
import { fadeInUp, staggerContainer } from '../lib/utils';

export const solutionsData = [
  {
    slug: 'whatsapp-business',
    tag: 'MESSAGING',
    icon: MessageSquare,
    title: 'WhatsApp Business API',
    tagline: "Engage customers on the world's most popular messaging app",
    heroImg: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=1200&q=80',
    accent: 'text-emerald-500',
    accentBg: 'bg-emerald-500',
    accentLight: 'bg-emerald-50',
    dot: 'bg-emerald-500',
    border: 'border-t-emerald-500',
    btn: 'border-emerald-600 text-emerald-700 hover:bg-emerald-600 hover:text-white',
    overview: "WhatsApp Business API lets you connect with over 2 billion users on WhatsApp at scale. Whether you're sending OTPs, running marketing campaigns, or providing customer support. Our platform gives you the tools to do it all from a single dashboard.",
    description: [
      "Build intelligent chatbots that handle FAQs, lead qualification, and order tracking 24/7 without human intervention.",
      "Send rich media messages including images, videos, PDFs, and location pins to keep customers engaged and informed.",
      "Accept payments directly inside WhatsApp conversations using WhatsApp Pay integration.",
      "Manage multiple agents in a shared inbox with assignment rules, SLA tracking, and conversation history.",
    ],
    features: [
      { title: 'Chatbot Builder', desc: 'Drag-and-drop flow builder to automate conversations without coding.' },
      { title: 'Broadcast Campaigns', desc: 'Send promotional messages to unlimited opted-in contacts.' },
      { title: 'Live Agent Chat', desc: 'Seamless handoff from bot to human agent with full context.' },
      { title: 'Payment Integration', desc: 'Collect payments via WhatsApp Pay inside the chat.' },
      { title: 'Rich Media Support', desc: 'Send images, videos, documents, and interactive buttons.' },
      { title: 'Read Receipts', desc: 'Track message delivery and read status in real time.' },
    ],
    useCases: ['E-commerce order updates', 'Banking OTP & alerts', 'Healthcare appointment reminders', 'EdTech course notifications'],
    stats: [{ v: '2B+', l: 'Active Users' }, { v: '98%', l: 'Open Rate' }, { v: '<3s', l: 'Delivery Time' }],
  },
  {
    slug: 'bulk-sms',
    tag: 'MESSAGING',
    icon: Smartphone,
    title: 'Bulk SMS & OTP',
    tagline: 'Fastest OTP delivery with 99.99% uptime guarantee',
    heroImg: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&q=80',
    accent: 'text-indigo-500',
    accentBg: 'bg-indigo-500',
    accentLight: 'bg-indigo-50',
    dot: 'bg-indigo-500',
    border: 'border-t-indigo-500',
    btn: 'border-indigo-600 text-indigo-700 hover:bg-indigo-600 hover:text-white',
    overview: "Our Bulk SMS & OTP platform delivers messages in under 5 seconds with 99.99% uptime. Built on ISO 27001 certified infrastructure with TRAI-compliant DLT integration, it's the most reliable SMS gateway for Indian businesses.",
    description: [
      "Send transactional OTPs for login, payment verification, and account security with guaranteed 5-second delivery.",
      "Run promotional campaigns to thousands of contacts simultaneously with intelligent routing for best delivery rates.",
      "Full DLT compliance built-in. Entity registration, header management, and template approval handled for you.",
      "Real-time delivery reports with detailed analytics on delivery rates, failures, and carrier-wise performance.",
    ],
    features: [
      { title: '5-sec OTP Delivery', desc: 'Guaranteed sub-5-second delivery for time-sensitive OTPs.' },
      { title: 'DLT Compliant', desc: 'Fully TRAI-compliant with automated DLT registration support.' },
      { title: 'Unlimited Validity', desc: 'No expiry on your SMS credits. Use them whenever you need.' },
      { title: 'Real-time Analytics', desc: 'Live delivery reports with carrier-wise breakdown.' },
      { title: 'Smart Routing', desc: 'Intelligent routing to maximize delivery rates across operators.' },
      { title: 'REST API & SDK', desc: 'Easy integration with comprehensive docs and code samples.' },
    ],
    useCases: ['Fintech OTP verification', 'E-commerce order alerts', 'Healthcare appointment reminders', 'Logistics delivery updates'],
    stats: [{ v: '<5s', l: 'OTP Delivery' }, { v: '99.99%', l: 'Uptime SLA' }, { v: '190+', l: 'Countries' }],
  },
  {
    slug: 'google-rcs',
    tag: 'RICH MESSAGING',
    icon: Globe,
    title: 'Google RCS Messaging',
    tagline: 'Next-generation messaging with rich interactive content',
    heroImg: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=1200&q=80',
    accent: 'text-sky-500',
    accentBg: 'bg-sky-500',
    accentLight: 'bg-sky-50',
    dot: 'bg-sky-500',
    border: 'border-t-sky-500',
    btn: 'border-sky-600 text-sky-700 hover:bg-sky-600 hover:text-white',
    overview: "Google RCS (Rich Communication Services) is the next evolution of SMS, delivering branded, interactive messages directly in the native Android messaging app. No app download required. Verified sender identity builds trust and drives engagement.",
    description: [
      "Send rich media carousels with images, titles, and action buttons, all inside the default SMS app.",
      "Verified business sender ID with a blue checkmark so customers know the message is genuinely from you.",
      "Interactive quick-reply buttons let customers respond with a tap, driving higher engagement than plain SMS.",
      "Automatic fallback to SMS ensures 100% delivery even on devices that don't support RCS.",
    ],
    features: [
      { title: 'Rich Media Carousels', desc: 'Send scrollable cards with images, titles, and CTAs.' },
      { title: 'Interactive Buttons', desc: 'Quick-reply and action buttons for one-tap responses.' },
      { title: 'Verified Sender ID', desc: 'Blue checkmark verification builds customer trust.' },
      { title: 'Read Receipts', desc: 'Know exactly when your message was read.' },
      { title: 'SMS Fallback', desc: 'Automatic fallback to SMS for non-RCS devices.' },
      { title: 'Analytics Dashboard', desc: 'Track impressions, clicks, and conversions in real time.' },
    ],
    useCases: ['Retail product promotions', 'Banking transaction alerts', 'Travel booking confirmations', 'Food delivery order tracking'],
    stats: [{ v: '3x', l: 'Higher Engagement' }, { v: '100%', l: 'Delivery Rate' }, { v: '0', l: 'App Downloads Needed' }],
  },
  {
    slug: 'voice-ivr',
    tag: 'VOICE',
    icon: Phone,
    title: 'Voice & IVR Solutions',
    tagline: 'Crystal-clear voice communication at enterprise scale',
    heroImg: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200&q=80',
    accent: 'text-orange-500',
    accentBg: 'bg-orange-500',
    accentLight: 'bg-orange-50',
    dot: 'bg-orange-500',
    border: 'border-t-orange-500',
    btn: 'border-orange-600 text-orange-700 hover:bg-orange-600 hover:text-white',
    overview: "Our cloud telephony platform powers intelligent IVR systems, outbound voice campaigns, and click-to-call functionality for businesses of all sizes. Build complex call flows visually with no coding required.",
    description: [
      "Design multi-level IVR menus with our drag-and-drop builder to route calls based on input, time, or agent availability.",
      "Run outbound voice broadcasting campaigns to thousands of contacts simultaneously with personalized messages.",
      "Enable click-to-call on your website or app so customers can connect with your team in one click.",
      "Record all calls automatically, get transcriptions, and analyze call quality with detailed analytics.",
    ],
    features: [
      { title: 'Multi-level IVR Builder', desc: 'Visual drag-and-drop IVR flow designer.' },
      { title: 'Outbound Broadcasting', desc: 'Reach thousands of customers with automated voice calls.' },
      { title: 'Click-to-Call', desc: 'One-click calling from your website or CRM.' },
      { title: 'Call Recording', desc: 'Automatic recording with cloud storage and playback.' },
      { title: 'Missed Call Alerts', desc: 'Capture leads with missed call services.' },
      { title: 'Real-time Analytics', desc: 'Call duration, answer rates, and agent performance.' },
    ],
    useCases: ['Customer support IVR', 'Lead generation campaigns', 'Payment reminders', 'Appointment confirmations'],
    stats: [{ v: 'HD', l: 'Voice Quality' }, { v: '99.9%', l: 'Call Uptime' }, { v: '24/7', l: 'Availability' }],
  },
  {
    slug: 'email-marketing',
    tag: 'EMAIL',
    icon: Mail,
    title: 'Email Marketing API',
    tagline: 'Intelligent email delivery with advanced automation',
    heroImg: 'https://images.unsplash.com/photo-1596526131083-e8c633c948d2?w=1200&q=80',
    accent: 'text-rose-500',
    accentBg: 'bg-rose-500',
    accentLight: 'bg-rose-50',
    dot: 'bg-rose-500',
    border: 'border-t-rose-500',
    btn: 'border-rose-600 text-rose-700 hover:bg-rose-600 hover:text-white',
    overview: "Our Email Marketing API delivers transactional and marketing emails with industry-leading inbox placement rates. From welcome sequences to abandoned cart recovery. Automate your entire email lifecycle with our powerful platform.",
    description: [
      "High-deliverability infrastructure with dedicated IPs, domain authentication (SPF, DKIM, DMARC), and reputation monitoring.",
      "Build beautiful email templates with our drag-and-drop editor or send via REST API for transactional emails.",
      "A/B test subject lines, content, and send times to continuously improve open rates and conversions.",
      "Advanced segmentation lets you target the right audience with the right message at the right time.",
    ],
    features: [
      { title: 'High Deliverability', desc: 'Dedicated IPs with domain authentication for inbox placement.' },
      { title: 'Drag-and-Drop Builder', desc: 'Create beautiful emails without writing HTML.' },
      { title: 'A/B Testing', desc: 'Test and optimize subject lines, content, and timing.' },
      { title: 'Advanced Segmentation', desc: 'Target audiences based on behavior, demographics, and more.' },
      { title: 'Automation Workflows', desc: 'Set up drip campaigns and triggered email sequences.' },
      { title: 'Open & Click Tracking', desc: 'Real-time analytics on every email sent.' },
    ],
    useCases: ['Transactional receipts', 'Welcome email sequences', 'Abandoned cart recovery', 'Newsletter campaigns'],
    stats: [{ v: '99%', l: 'Inbox Rate' }, { v: '45%', l: 'Avg Open Rate' }, { v: '10M+', l: 'Emails/Day' }],
  },
  {
    slug: 'dlt-registration',
    tag: 'COMPLIANCE',
    icon: FileCheck,
    title: 'DLT Registration',
    tagline: 'Hassle-free TRAI compliance for your business',
    heroImg: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1200&q=80',
    accent: 'text-violet-500',
    accentBg: 'bg-violet-500',
    accentLight: 'bg-violet-50',
    dot: 'bg-violet-500',
    border: 'border-t-violet-500',
    btn: 'border-violet-600 text-violet-700 hover:bg-violet-600 hover:text-white',
    overview: "TRAI's Distributed Ledger Technology (DLT) mandate requires all businesses sending commercial SMS in India to register their entity, headers, and templates. Our compliance team handles the entire process end-to-end so you can focus on your business.",
    description: [
      "Complete entity registration on all major telecom operators including Airtel, Jio, BSNL, and Vi, with a single point of contact.",
      "Header and Sender ID registration and management so your messages always show your brand name.",
      "Template creation and approval with expert guidance to ensure your message templates meet TRAI guidelines.",
      "Ongoing compliance support. We monitor regulatory changes and update your registrations proactively.",
    ],
    features: [
      { title: 'Entity Registration', desc: 'Register on all operators with a single application.' },
      { title: 'Header Registration', desc: 'Get your brand Sender ID approved across all operators.' },
      { title: 'Template Approval', desc: 'Expert-guided template creation and fast approval.' },
      { title: 'Consent Management', desc: 'Set up compliant consent collection workflows.' },
      { title: 'Fast Processing', desc: 'Expedited processing with dedicated compliance managers.' },
      { title: 'Ongoing Support', desc: 'Proactive monitoring and updates as regulations change.' },
    ],
    useCases: ['New business SMS setup', 'Template re-registration', 'Operator migration', 'Compliance audit support'],
    stats: [{ v: '100%', l: 'Compliance Rate' }, { v: '3-5', l: 'Days Processing' }, { v: 'All', l: 'Operators Covered' }],
  },
];

export default function Solutions() {
  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-gray-900 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '48px 48px' }} />
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="text-xs font-bold tracking-[0.2em] text-indigo-400 uppercase mb-4">Solutions</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }} className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight mb-6 leading-tight">
            Communication Solutions for Every Need
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }} className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
            From WhatsApp to Voice, SMS to Email. Explore our full suite of communication channels built for India's businesses.
          </motion.p>
        </div>
      </section>

      {/* Solutions overview cards */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {solutionsData.map((sol) => (
              <motion.div
                key={sol.slug}
                variants={fadeInUp}
                className={`group bg-white border border-gray-100 border-t-4 ${sol.border} hover:shadow-md transition-all duration-300 overflow-hidden`}
              >
                {/* Image */}
                <div className="h-44 overflow-hidden">
                  <img src={sol.heroImg} alt={sol.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>

                <div className="p-6">
                  <span className={`text-[10px] font-black tracking-[0.2em] uppercase ${sol.accent} mb-2 block`}>{sol.tag}</span>
                  <h3 className="text-base font-black text-gray-900 tracking-tight mb-2">{sol.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed mb-5 line-clamp-2">{sol.tagline}</p>

                  {/* Mini feature list */}
                  <ul className="space-y-1.5 mb-5">
                    {sol.features.slice(0, 3).map((f) => (
                      <li key={f.title} className="flex items-center gap-2 text-xs text-gray-600">
                        <span className={`w-1.5 h-1.5 rounded-full ${sol.dot} flex-shrink-0`} />
                        {f.title}
                      </li>
                    ))}
                  </ul>

                  <Link
                    to={`/solutions/${sol.slug}`}
                    className={`inline-flex items-center gap-1.5 text-xs font-black tracking-widest border-2 px-4 py-2 transition-all duration-200 ${sol.btn}`}
                  >
                    LEARN MORE <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
