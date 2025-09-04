"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import {
  CheckCircle,
  QrCode,
  Star,
  TrendingUp,
  Users,
  Zap,
  Shield,
  ArrowRight,
  UserX,
  MessageSquare,
  BarChart3,
  Clock,
  Target,
} from "lucide-react"

export default function MicroComplaintLanding() {
  const [scrollY, setScrollY] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const [nearMissStep, setNearMissStep] = useState(0)
  const [hoveredFeature, setHoveredFeature] = useState<number | null>(null)
  const dashboardRef = useRef<HTMLDivElement>(null)
  const feedbackRef = useRef<HTMLDivElement>(null)
  const processRef = useRef<HTMLDivElement>(null)
  const [dashboardInView, setDashboardInView] = useState(false)
  const [feedbackInView, setFeedbackInView] = useState(false)
  const [processInView, setProcessInView] = useState(false)
  const [elementsInView, setElementsInView] = useState<Record<string, boolean>>({})
  
  // Animation states for data visualization
  const [dashboardAnimated, setDashboardAnimated] = useState(false)
  const [feedbackStarsAnimated, setFeedbackStarsAnimated] = useState(false)
  const [trendCount, setTrendCount] = useState(0)
  
  // Data for animated dashboard
  const dashboardData = [
    { issue: "Slow service", count: 12, width: 85 },
    { issue: "Cold food", count: 8, width: 65 },
    { issue: "Noisy environment", count: 5, width: 45 },
  ]

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener("scroll", handleScroll)
    setIsVisible(true)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.target === dashboardRef.current) {
            setDashboardInView(entry.isIntersecting)
            if (entry.isIntersecting && !dashboardAnimated) {
              setDashboardAnimated(true)
              // Animate trend counter
              let count = 0
              const target = 23
              const increment = target / 30
              const timer = setInterval(() => {
                count += increment
                if (count >= target) {
                  setTrendCount(target)
                  clearInterval(timer)
                } else {
                  setTrendCount(Math.floor(count))
                }
              }, 50)
            }
          }
          if (entry.target === feedbackRef.current) {
            setFeedbackInView(entry.isIntersecting)
            if (entry.isIntersecting && !feedbackStarsAnimated) {
              setFeedbackStarsAnimated(true)
            }
          }
          if (entry.target === processRef.current) {
            setProcessInView(entry.isIntersecting)
          }
          // Track individual elements
          const elementId = entry.target.getAttribute('data-observe-id')
          if (elementId) {
            setElementsInView(prev => ({
              ...prev,
              [elementId]: entry.isIntersecting
            }))
          }
        })
      },
      { threshold: 0.2, rootMargin: '-50px' },
    )

    if (dashboardRef.current) observer.observe(dashboardRef.current)
    if (feedbackRef.current) observer.observe(feedbackRef.current)
    if (processRef.current) observer.observe(processRef.current)
    
    // Observe all elements with data-observe-id
    const observeElements = () => {
      document.querySelectorAll('[data-observe-id]').forEach(el => {
        observer.observe(el)
      })
    }
    
    // Use setTimeout to ensure elements are rendered
    setTimeout(observeElements, 100)

    return () => {
      window.removeEventListener("scroll", handleScroll)
      observer.disconnect()
    }
  }, [dashboardAnimated, feedbackStarsAnimated])

  useEffect(() => {
    const interval = setInterval(() => {
      setNearMissStep((prev) => (prev + 1) % 4)
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50/80 to-white text-slate-900 font-light">
      {/* Header with refined spacing and typography */}
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-700 ease-out ${
          scrollY > 50 ? "bg-white/95 backdrop-blur-xl border-b border-slate-200/20 shadow-sm" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-8 py-5 flex items-center justify-between">
          <div className="flex items-center space-x-3 group">
            <div className="relative">
              <QrCode className="h-7 w-7 text-slate-800 transition-transform duration-300 group-hover:scale-110" />
            </div>
            <span className="text-xl font-semibold text-slate-800 tracking-tight">Micro-Complaint</span>
          </div>
          <nav className="hidden md:flex items-center space-x-10">
            <a
              href="#features"
              className="text-slate-600 hover:text-slate-800 transition-all duration-300 font-medium text-sm tracking-wide"
            >
              Features
            </a>
            <a
              href="#customers"
              className="text-slate-600 hover:text-slate-800 transition-all duration-300 font-medium text-sm tracking-wide"
            >
              For Customers
            </a>
            <a
              href="#business"
              className="text-slate-600 hover:text-slate-800 transition-all duration-300 font-medium text-sm tracking-wide"
            >
              For Business
            </a>
            <Button className="bg-orange-600 hover:bg-orange-700 text-white shadow-sm hover:shadow-md hover:scale-[1.02] transition-all duration-300 border-0 font-medium px-6 py-2.5 text-sm">
              Get Started
            </Button>
          </nav>
        </div>
      </header>

      {/* Hero Section - Left-aligned with intentional line breaks */}
      <section className="relative pt-40 pb-32 overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-32 right-20 w-[600px] h-[600px] bg-gradient-radial from-orange-600/10 to-transparent rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-radial from-slate-200/50 to-transparent rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-12 gap-8 items-center">
            <div className="col-span-12 lg:col-span-8">
              <h1
                className={`text-5xl md:text-7xl lg:text-8xl font-bold text-slate-900 mb-8 transition-all duration-1000 tracking-tight leading-[0.9] ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                data-observe-id="hero-title"
              >
                <span className="block">The Complaints</span>
                <span className="block">You Never Hear.</span>
              </h1>
              <div className="max-w-xl">
                <p
                  className={`text-xl md:text-2xl text-slate-600 mb-10 leading-relaxed font-normal transition-all duration-1000 delay-200 ${
                    isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                  }`}
                >
                  Capture the 'near-miss' feedback that silently drives customers away.<br />
                  Micro-Complaint is the simple, elegant solution for small businesses.
                </p>
                <div
                  className={`flex flex-col sm:flex-row gap-4 transition-all duration-1000 delay-400 ${
                    isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                  }`}
                >
                  <Button
                    size="lg"
                    className="group bg-orange-600 hover:bg-orange-700 text-white px-8 py-4 text-base font-medium shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all duration-300 border-0"
                  >
                    Start Free Trial
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="group border border-slate-300 text-slate-700 hover:bg-slate-50 hover:border-slate-400 px-8 py-4 text-base font-medium bg-white/80 backdrop-blur-sm shadow-sm hover:shadow-md hover:scale-[1.02] transition-all duration-300"
                  >
                    Watch Demo
                    <div className="ml-2 w-2 h-2 bg-slate-400 rounded-full group-hover:bg-orange-600 transition-colors"></div>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Flow Section - Asymmetrical Layout */}
      <section className="py-32 overflow-hidden bg-white">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-12 gap-8 items-center">
            <div className="col-span-12 lg:col-span-5">
              <h2 
                className="text-4xl md:text-5xl font-bold text-slate-900 mb-8 tracking-tight leading-tight"
                data-observe-id="process-title"
              >
                <span className={`block transition-all duration-800 ${
                  elementsInView['process-title'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}>
                  Don't Let Feedback
                </span>
                <span className={`block transition-all duration-800 delay-200 ${
                  elementsInView['process-title'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}>
                  Slip Away
                </span>
              </h2>
              <p 
                className={`text-lg text-slate-600 leading-relaxed max-w-md transition-all duration-800 delay-400 ${
                  elementsInView['process-title'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
              >
                Most customer frustrations never reach you. Our elegant system captures feedback at the moment of truth, 
                before customers walk away forever.
              </p>
            </div>
            
            <div className="col-span-12 lg:col-span-7" ref={processRef}>
              <div className="relative">
                {/* Custom Process Flow with Animated Line Drawing */}
                <div className="flex items-center justify-between relative">
                  {/* Step 1 */}
                  <div
                    className={`flex flex-col items-center space-y-4 transition-all duration-700 delay-200 ${
                      processInView ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-8 scale-95"
                    }`}
                  >
                    <div className="relative">
                      <div className="w-20 h-20 bg-white border-2 border-slate-200 rounded-2xl flex items-center justify-center shadow-lg shadow-slate-900/5 hover:shadow-xl hover:shadow-slate-900/10 transition-all duration-300">
                        <MessageSquare className="h-8 w-8 text-slate-600" />
                      </div>
                    </div>
                    <div className="text-center">
                      <p className="text-sm font-medium text-slate-700">Frustrated</p>
                      <p className="text-xs text-slate-500">Customer</p>
                    </div>
                  </div>

                  {/* Animated Connector 1 */}
                  <div className="flex-1 px-4 relative">
                    <div className="h-0.5 bg-slate-100 rounded-full"></div>
                    <div 
                      className={`absolute top-0 left-4 h-0.5 bg-gradient-to-r from-slate-300 to-slate-400 rounded-full transition-all duration-1000 delay-600 ${
                        processInView ? 'w-full' : 'w-0'
                      }`}
                    ></div>
                  </div>

                  {/* Step 2 */}
                  <div
                    className={`flex flex-col items-center space-y-4 transition-all duration-700 delay-800 ${
                      processInView ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-8 scale-95"
                    }`}
                  >
                    <div className="relative">
                      <div className="w-20 h-20 bg-white border-2 border-slate-200 rounded-2xl flex items-center justify-center shadow-lg shadow-slate-900/5 hover:shadow-xl hover:shadow-slate-900/10 transition-all duration-300">
                        <UserX className="h-8 w-8 text-slate-400" />
                      </div>
                      <div className="absolute inset-0 border-2 border-dashed border-slate-300 rounded-2xl opacity-40"></div>
                    </div>
                    <div className="text-center">
                      <p className="text-sm font-medium text-slate-700">Silent</p>
                      <p className="text-xs text-slate-500">Exit</p>
                    </div>
                  </div>

                  {/* Animated Connector 2 */}
                  <div className="flex-1 px-4 relative">
                    <div className="h-0.5 bg-slate-100 rounded-full"></div>
                    <div 
                      className={`absolute top-0 left-0 h-0.5 bg-gradient-to-r from-orange-300 to-orange-400 rounded-full transition-all duration-1000 delay-1200 ${
                        processInView ? 'w-full' : 'w-0'
                      }`}
                    ></div>
                  </div>

                  {/* Step 3 */}
                  <div
                    className={`flex flex-col items-center space-y-4 transition-all duration-700 delay-1400 ${
                      processInView ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-8 scale-95"
                    }`}
                  >
                    <div className="relative">
                      <div className="w-20 h-20 bg-orange-50 border-2 border-orange-200 rounded-2xl flex items-center justify-center shadow-lg shadow-orange-900/5 hover:shadow-xl hover:shadow-orange-900/10 transition-all duration-300">
                        <QrCode className="h-8 w-8 text-orange-600" />
                      </div>
                      <CheckCircle
                        className={`absolute -bottom-1 -right-1 h-6 w-6 text-orange-600 bg-white rounded-full transition-all duration-500 delay-1600 ${
                          processInView ? "scale-100 opacity-100" : "scale-0 opacity-0"
                        }`}
                      />
                    </div>
                    <div className="text-center">
                      <p className="text-sm font-medium text-slate-700">Feedback</p>
                      <p className="text-xs text-slate-500">Captured</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Feedback Section - Asymmetrical Two-Column */}
      <section id="customers" className="py-32 bg-gradient-to-b from-slate-50/50 to-white">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-12 gap-16 items-center">
            <div className="col-span-12 lg:col-span-6" data-observe-id="customer-content">
              <h2 className={`text-4xl md:text-5xl font-bold text-slate-900 mb-8 tracking-tight leading-tight transition-all duration-800 ${
                elementsInView['customer-content'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}>
                Effortless Feedback for Your Customers
              </h2>
              <div className={`max-w-lg transition-all duration-800 delay-200 ${
                elementsInView['customer-content'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}>
                <p className="text-lg text-slate-600 mb-12 leading-relaxed">
                  No apps to download. No accounts to create. Just scan, share, and go. 
                  Your customers will actually want to give feedback.
                </p>
                <div className="space-y-8">
                  {[
                    { text: "Scan QR code in 2 seconds", icon: QrCode },
                    { text: "Share feedback in under 30 seconds", icon: Clock },
                    { text: "No personal information required", icon: Shield },
                  ].map((item, index) => {
                    const Icon = item.icon
                    return (
                      <div key={index} className={`flex items-start space-x-4 group transition-all duration-500 delay-${(index + 3) * 100} ${
                        elementsInView['customer-content'] ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'
                      }`}>
                        <div className="relative mt-1">
                          <Icon className="h-5 w-5 text-orange-600 group-hover:scale-110 transition-transform duration-300" />
                        </div>
                        <span className="text-slate-700 text-base font-medium leading-relaxed">{item.text}</span>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
            
            <div className="col-span-12 lg:col-span-6" ref={feedbackRef}>
              <div
                className={`transition-all duration-1000 ${
                  feedbackInView ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
                }`}
              >
                <div className="bg-white rounded-3xl p-8 shadow-xl shadow-slate-900/10 border border-slate-100 hover:shadow-2xl hover:shadow-slate-900/15 transition-all duration-500">
                  <div className="bg-slate-50/80 rounded-2xl p-8 border border-slate-100/50">
                    <h3 className="text-xl font-semibold text-slate-900 mb-8">Quick Feedback</h3>
                    <div className="space-y-8">
                      <div>
                        <label className="text-sm font-medium text-slate-700 mb-4 block">How was your experience?</label>
                        <div className="flex space-x-3">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              className={`h-7 w-7 text-orange-600 fill-current cursor-pointer hover:scale-125 transition-all duration-300 ${
                                feedbackStarsAnimated 
                                  ? "opacity-100 translate-y-0" 
                                  : "opacity-0 translate-y-4"
                              }`}
                              style={{ 
                                transitionDelay: `${star * 100}ms`,
                                transform: feedbackStarsAnimated ? 'scale(1)' : 'scale(0.8)'
                              }}
                            />
                          ))}
                        </div>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-slate-700 mb-4 block">What could we improve?</label>
                        <Textarea
                          placeholder="Tell us what happened..."
                          className="border-slate-200 focus:border-orange-600 focus:ring-orange-600/20 rounded-xl resize-none h-24 text-sm"
                        />
                      </div>
                      <Button className="w-full bg-orange-600 hover:bg-orange-700 text-white font-medium py-3 rounded-xl shadow-sm hover:shadow-md hover:scale-[1.02] transition-all duration-300">
                        Submit Feedback
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Business Insights Section - Asymmetrical Two-Column */}
      <section id="business" className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-12 gap-16 items-center">
            <div className="col-span-12 lg:col-span-6 order-2 lg:order-1" ref={dashboardRef}>
              <div
                className={`transition-all duration-1000 ${
                  dashboardInView ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
                }`}
              >
                <div className="bg-white rounded-3xl p-8 shadow-xl shadow-slate-900/10 border border-slate-100 hover:shadow-2xl hover:shadow-slate-900/15 transition-all duration-500">
                  <h3 className="text-xl font-semibold text-slate-900 mb-8">Dashboard Overview</h3>
                  <div className="space-y-8">
                    <div>
                      <h4 className="text-sm font-medium text-slate-700 mb-6">Top 3 Issues This Week</h4>
                      <div className="space-y-5">
                        {dashboardData.map((item, index) => (
                          <div key={index} className="space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-medium text-slate-800">{item.issue}</span>
                              <span className="text-sm font-semibold text-slate-600">{item.count}</span>
                            </div>
                            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                              <div
                                className={`h-full ${item.color} rounded-full transition-all duration-1200 ease-out`}
                                style={{ 
                                  width: dashboardAnimated ? `${item.width}%` : "0%",
                                  transitionDelay: `${index * 200}ms`
                                }}
                              ></div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="pt-6 border-t border-slate-100">
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-sm font-medium text-slate-700">Feedback Trend</span>
                        <TrendingUp className="h-5 w-5 text-orange-600" />
                      </div>
                      <div
                        className={`text-3xl font-bold text-slate-900 mb-2 transition-all duration-1000 ${
                          dashboardAnimated ? "scale-100 opacity-100" : "scale-75 opacity-0"
                        }`}
                      >
                        +{trendCount}%
                      </div>
                      <div className="text-sm text-slate-500 font-medium">vs last week</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="col-span-12 lg:col-span-6 order-1 lg:order-2" data-observe-id="business-content">
              <h2 className={`text-4xl md:text-5xl font-bold text-slate-900 mb-8 tracking-tight leading-tight transition-all duration-800 ${
                elementsInView['business-content'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}>
                Actionable Insights for Your Business
              </h2>
              <div className={`max-w-lg transition-all duration-800 delay-200 ${
                elementsInView['business-content'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}>
                <p className="text-lg text-slate-600 mb-12 leading-relaxed">
                  Transform silent frustrations into clear action items. See patterns, 
                  track improvements, and build customer loyalty.
                </p>
                <div className="space-y-8">
                  {[
                    { icon: BarChart3, text: "Real-time feedback analytics" },
                    { icon: Users, text: "Customer sentiment tracking" },
                    { icon: Target, text: "Automated issue prioritization" },
                  ].map((item, index) => {
                    const Icon = item.icon
                    return (
                      <div key={index} className={`flex items-start space-x-4 group transition-all duration-500 delay-${(index + 3) * 100} ${
                        elementsInView['business-content'] ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'
                      }`}>
                        <div className="relative mt-1">
                          <Icon className="h-5 w-5 text-orange-600 group-hover:scale-110 transition-transform duration-300" />
                        </div>
                        <span className="text-slate-700 text-base font-medium leading-relaxed">{item.text}</span>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section - Deconstructed Cards */}
      <section id="features" className="py-32 bg-gradient-to-b from-slate-50/30 to-white">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-12 gap-8 mb-20">
            <div className="col-span-12 lg:col-span-8">
              <h2 
                className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight leading-tight"
                data-observe-id="features-title"
              >
                <span className={`block transition-all duration-800 ${
                  elementsInView['features-title'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}>
                  Simple. Powerful.
                </span>
                <span className={`block transition-all duration-800 delay-200 ${
                  elementsInView['features-title'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}>
                  Effective.
                </span>
              </h2>
            </div>
          </div>
          
          <div className="grid grid-cols-12 gap-12 lg:gap-16">
            {[
              {
                icon: QrCode,
                title: "QR Code Magic",
                description:
                  "Place QR codes anywhere customers might have feedback. Tables, receipts, checkout counters.",
              },
              {
                icon: Zap,
                title: "Instant Insights",
                description: "Get real-time notifications and weekly summaries of customer feedback patterns.",
              },
              {
                icon: Users,
                title: "Customer Retention",
                description:
                  "Turn frustrated customers into loyal advocates by showing you care about their experience.",
              },
            ].map((feature, index) => {
              const Icon = feature.icon
              return (
                <div
                  key={index}
                  className="col-span-12 md:col-span-6 lg:col-span-4"
                  data-observe-id={`feature-${index}`}
                >
                  <div
                    className={`cursor-pointer transition-all duration-700 delay-${index * 100} group ${
                      elementsInView[`feature-${index}`] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                    }`}
                    onMouseEnter={() => setHoveredFeature(index)}
                    onMouseLeave={() => setHoveredFeature(null)}
                  >
                    <div className="mb-8">
                      <div className={`relative transition-all duration-500 ${
                        hoveredFeature === index ? 'scale-110' : 'scale-100'
                      }`}>
                        <Icon
                          className={`h-12 w-12 text-orange-600 transition-all duration-300 ${
                            hoveredFeature === index ? "text-orange-700" : ""
                          }`}
                        />
                        {hoveredFeature === index && (
                          <div className="absolute inset-0 w-12 h-12 bg-orange-100 rounded-xl -z-10 animate-pulse"></div>
                        )}
                      </div>
                    </div>
                    <h3 className={`text-xl font-semibold text-slate-900 mb-4 transition-all duration-300 ${
                      hoveredFeature === index ? 'text-slate-800' : ''
                    }`}>
                      {feature.title}
                    </h3>
                    <p className="text-slate-600 leading-relaxed text-base max-w-sm">
                      {feature.description}
                    </p>
                    
                    {/* Subtle interaction indicator */}
                    <div className={`mt-6 h-0.5 bg-gradient-to-r from-orange-600 to-orange-400 transition-all duration-500 ${
                      hoveredFeature === index ? 'w-12 opacity-100' : 'w-0 opacity-0'
                    }`}></div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section - Refined */}
      <section className="py-32 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 right-20 w-[500px] h-[500px] bg-gradient-radial from-orange-600 to-transparent rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 left-20 w-[400px] h-[400px] bg-gradient-radial from-orange-400 to-transparent rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-12 gap-8">
            <div className="col-span-12 lg:col-span-8">
              <h2 
                className="text-4xl md:text-6xl font-bold mb-8 tracking-tight leading-tight"
                data-observe-id="cta-title"
              >
                <span className={`block transition-all duration-800 ${
                  elementsInView['cta-title'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}>
                  Ready to Hear What
                </span>
                <span className={`block transition-all duration-800 delay-200 ${
                  elementsInView['cta-title'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}>
                  You're Missing?
                </span>
              </h2>
              <div className={`max-w-2xl transition-all duration-800 delay-400 ${
                elementsInView['cta-title'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}>
                <p className="text-xl text-slate-300 mb-12 leading-relaxed font-light">
                  Join hundreds of small businesses already capturing valuable feedback with Micro-Complaint.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button
                    size="lg"
                    className="group bg-orange-600 hover:bg-orange-700 text-white px-8 py-4 text-base font-medium shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all duration-300"
                  >
                    Start Your Free Trial
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="group border border-slate-400 text-slate-300 hover:bg-white/10 hover:border-slate-300 px-8 py-4 text-base font-medium bg-white/5 backdrop-blur-sm shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all duration-300"
                  >
                    Schedule Demo
                    <div className="ml-2 w-2 h-2 bg-orange-600 rounded-full group-hover:animate-pulse"></div>
                  </Button>
                </div>
                <div className="flex items-center space-x-3 mt-8">
                  <Shield className="h-4 w-4 text-orange-600" />
                  <p className="text-sm text-slate-400 font-medium">No credit card required • 14-day free trial</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer - Refined */}
      <footer className="py-20 bg-slate-900 text-slate-400 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-12 gap-8 mb-16">
            <div className="col-span-12 md:col-span-6 lg:col-span-8">
              <div className="flex items-center space-x-3 mb-6 group">
                <QrCode className="h-7 w-7 text-orange-600 group-hover:scale-110 transition-transform duration-300" />
                <span className="text-2xl font-semibold text-white tracking-tight">Micro-Complaint</span>
                <CheckCircle className="h-4 w-4 text-orange-600 animate-pulse" />
              </div>
              <p className="text-slate-500 max-w-md leading-relaxed">
                Transforming silent customer frustrations into actionable business insights.
              </p>
            </div>
            <div className="col-span-12 md:col-span-6 lg:col-span-4">
              <div className="flex flex-wrap gap-8 text-sm">
                {["Privacy", "Terms", "Support", "Contact"].map((link) => (
                  <a
                    key={link}
                    href="#"
                    className="hover:text-white transition-all duration-300 font-medium hover:scale-105"
                  >
                    {link}
                  </a>
                ))}
              </div>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8">
            <p className="text-slate-500 text-sm">&copy; 2024 Micro-Complaint. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
