"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
// Aggiungi l'import per l'icona WhatsApp
import { ChevronRight, Star, ExternalLink, Menu, X, Scissors, MessageCircle } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export default function Home() {
  const [isPulsing, setIsPulsing] = useState(true)
  const carouselRef = useRef<HTMLDivElement>(null)
  const [currentReviewIndex, setCurrentReviewIndex] = useState(0)
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  // Handle scroll for sticky header
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setIsPulsing((prev) => !prev)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const carousel = carouselRef.current
    if (!carousel) return

    const scrollCarousel = () => {
      if (carousel.scrollLeft >= carousel.scrollWidth - carousel.clientWidth) {
        carousel.scrollLeft = 0
      } else {
        carousel.scrollLeft += 1
      }
    }

    const intervalId = setInterval(scrollCarousel, 30)
    return () => clearInterval(intervalId)
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentReviewIndex((prev) => (prev + 1) % reviews.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "auto"
    }
    return () => {
      document.body.style.overflow = "auto"
    }
  }, [mobileMenuOpen])

  const services = [
    {
      name: "Taglio Uomo",
      price: "€ 25",
      description:
        "Look personalizzato con shampoo, styling e consulenza inclusi. Un'esperienza completa per rinnovare il tuo stile.",
      icon: "scissors",
    },
    {
      name: "Taglio Bimbo",
      price: "€ 20",
      description:
        "Esperienza delicata e paziente per i più piccoli, con tecniche specifiche e prodotti adatti alla loro età.",
      icon: "scissors",
    },
    {
      name: "Trattamento Barba",
      price: "€ 20",
      description:
        "Rasatura professionale con asciugamano caldo, oli essenziali e finish con prodotti premium per una barba impeccabile.",
      icon: "beard",
    },
    {
      name: "Regolazione Barba",
      price: "€ 15",
      description:
        "Rifinitura e modellamento preciso con prodotti di alta qualità per mantenere la tua barba sempre in forma.",
      icon: "beard",
    },
    {
      name: "Taglio + Barba",
      price: "€ 40",
      description:
        "Servizio completo premium che include taglio personalizzato e trattamento barba per un look totalmente rinnovato.",
      icon: "combined",
    },
  ]

  const reviews = [
    {
      name: "Vincenzo S.",
      text: "Locale molto elegante e alla moda, personale davvero molto professionale. Il titolare è davvero una persona molto gentile, attivo e all'avanguardia sulle nuove tendenze.",
      rating: 5,
    },
    {
      name: "Marco P.",
      text: "Roberto è bravissimo come barbiere prima di tutto - che è quel che conta - ha è discreto e cordiale insieme, puntuale e veloce ma con cura.",
      rating: 5,
    },
    {
      name: "Alessandro T.",
      text: "Numero 1 indiscusso! Roberto ha delle mani d'oro! Super consigliato.",
      rating: 5,
    },
    {
      name: "Saverio S.",
      text: "Servizio gentile e sorridente, ottimi parrucchieri, è sempre un piacere andarci a tagliare i capelli.",
      rating: 5,
    },
    {
      name: "Luca M.",
      text: "Professionalità, competenza e cortesia. Taglio impeccabile e ambiente accogliente. Consigliatissimo!",
      rating: 5,
    },
    {
      name: "Giovanni B.",
      text: "Finalmente un barbiere che sa interpretare le esigenze del cliente. Ottimo servizio e risultato perfetto.",
      rating: 5,
    },
  ]

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false)
    const element = document.getElementById(id)
    if (element) {
      const yOffset = -80 // Header height + some padding
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset
      window.scrollTo({ top: y, behavior: "smooth" })
    }
  }

  // Funzione per renderizzare l'icona del servizio
  const renderServiceIcon = (iconType: string) => {
    switch (iconType) {
      case "scissors":
        return (
          <div className="absolute right-6 bottom-6 opacity-5">
            <Scissors size={80} strokeWidth={1} />
          </div>
        )
      case "beard":
        return (
          <div className="absolute right-6 bottom-6 opacity-5">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="80"
              height="80"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-beard"
            >
              <path d="M12 2v7" />
              <path d="M8 9h8" />
              <path d="M18 12c0 2-1 6-6 6s-6-4-6-6" />
              <path d="M6 12v4c0 3 4 5 6 5s6-2 6-5v-4" />
            </svg>
          </div>
        )
      case "combined":
        return (
          <div className="absolute right-6 bottom-6 opacity-5">
            <div className="relative">
              <Scissors size={80} strokeWidth={1} />
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="60"
                height="60"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-beard absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
              >
                <path d="M12 2v7" />
                <path d="M8 9h8" />
                <path d="M18 12c0 2-1 6-6 6s-6-4-6-6" />
                <path d="M6 12v4c0 3 4 5 6 5s6-2 6-5v-4" />
              </svg>
            </div>
          </div>
        )
      default:
        return null
    }
  }

  return (
    <div className="flex min-h-screen flex-col overflow-hidden w-full">
      {/* WhatsApp Button */}
      <a
        href="https://wa.me/393XXXXXXXXX"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed top-6 left-1/2 transform -translate-x-1/2 z-[60] bg-[#748149] text-white p-4 rounded-full shadow-lg whatsapp-button"
        aria-label="Contattaci su WhatsApp"
      >
        <MessageCircle className="h-7 w-7" />
        <span className="absolute -top-2 -right-2 flex h-5 w-5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
          <span className="relative inline-flex rounded-full h-5 w-5 bg-[#748149]"></span>
        </span>
      </a>
      {/* Mobile Navigation */}
      <div
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? "bg-[#1a2e1a]/95 shadow-lg" : "bg-transparent"}`}
      >
        <div className="container mx-auto px-4 max-w-full py-4 flex justify-between items-center">
          <h2
            className={`font-serif font-bold transition-all duration-300 ${isScrolled ? "text-white text-xl" : "text-white/0 text-sm"}`}
          >
            Roberto D'Annunzio
          </h2>
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="text-white p-2 focus:outline-none"
            aria-label="Menu"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-black/95 z-50 flex flex-col">
          <div className="container mx-auto px-4 max-w-full py-4 flex justify-between items-center">
            <h2 className="font-serif font-bold text-white text-xl">Roberto D'Annunzio</h2>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="text-white p-2 focus:outline-none"
              aria-label="Chiudi menu"
            >
              <X className="h-6 w-6" />
            </button>
          </div>
          <div className="flex-1 flex flex-col items-center justify-center">
            <nav className="flex flex-col items-center space-y-8 text-xl">
              <button
                onClick={() => scrollToSection("about")}
                className="text-white hover:text-[#8a9a5b] transition-colors"
              >
                Chi Siamo
              </button>
              <button
                onClick={() => scrollToSection("galleria")}
                className="text-white hover:text-[#8a9a5b] transition-colors"
              >
                Galleria
              </button>
              <button
                onClick={() => scrollToSection("servizi")}
                className="text-white hover:text-[#8a9a5b] transition-colors"
              >
                Servizi
              </button>
              <button
                onClick={() => scrollToSection("recensioni")}
                className="text-white hover:text-[#8a9a5b] transition-colors"
              >
                Recensioni
              </button>
              <button
                onClick={() => scrollToSection("contatti")}
                className="text-white hover:text-[#8a9a5b] transition-colors"
              >
                Contatti
              </button>
              <a
                href="tel:051333044"
                className="relative px-8 py-3 text-lg font-bold rounded-md transition-all duration-1000 ease-in-out bg-[#1a2e1a] text-white border border-[#8a9a5b] group overflow-hidden neon-button mt-4"
              >
                <span className="relative z-10">PRENOTA ORA</span>
              </a>
            </nav>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section className="relative h-screen">
        <div className="absolute inset-0 bg-black/60 z-10"></div>
        <Image src="/barbershop-hero.png" alt="Roberto D'Annunzio Barberia" fill className="object-cover" priority />
        <div className="relative z-20 container mx-auto px-4 max-w-full h-full flex flex-col justify-center items-center text-center px-4">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-4 font-serif">Roberto D'Annunzio</h1>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 font-serif">
            Barberia <span className="text-[#8a9a5b]">&</span> Barber Shop
          </h2>
          <p className="text-xl md:text-2xl text-white mb-12 max-w-3xl font-sans">
            Tagli di qualità per uomini che vogliono distinguersi.
          </p>
          <a
            href="tel:051333044"
            className="relative px-6 py-3 md:px-8 md:py-4 text-base md:text-xl font-bold rounded-md transition-all duration-1000 ease-in-out bg-[#1a2e1a] text-white border border-[#8a9a5b] group overflow-hidden neon-button hero-cta w-[80%] max-w-xs sm:w-auto"
          >
            <span className="relative z-10 tracking-wide uppercase">Prenota Ora</span>
            <span className="absolute inset-0 bg-[#1a2e1a] group-hover:bg-[#2a3e2a] transition-colors duration-300"></span>
            <span
              className={`absolute inset-0 opacity-${isPulsing ? "60" : "30"} transition-opacity duration-1000 ease-in-out bg-gradient-to-r from-[#8a9a5b]/0 via-[#8a9a5b] to-[#8a9a5b]/0`}
            ></span>
            <ChevronRight className="inline-block ml-1 md:ml-2 h-4 w-4 md:h-5 md:w-5 relative z-10" />
          </a>
        </div>
        <div className="absolute bottom-8 left-0 right-0 z-20 flex justify-center">
          <button
            onClick={() => scrollToSection("about")}
            className="animate-bounce bg-white/10 rounded-full p-2 backdrop-blur-sm"
            aria-label="Scorri verso il basso"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-white h-6 w-6"
            >
              <path d="M12 5v14M19 12l-7 7-7-7" />
            </svg>
          </button>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 bg-[#1a2e1a]">
        <div className="container mx-auto px-4 max-w-full">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="relative h-[350px] md:h-[500px] rounded-lg overflow-hidden shadow-2xl">
              <Image
                src="/team-photo-new.png"
                alt="Roberto D'Annunzio Barberia Team"
                fill
                className="object-cover"
                style={{ objectPosition: "center top 2%" }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a2e1a]/80 to-transparent"></div>
            </div>
            <div className="text-white">
              <h2 className="text-2xl md:text-4xl font-bold mb-6 font-serif">
                L'eccellenza non è un dettaglio: <span className="text-[#8a9a5b]">è la nostra regola.</span>
              </h2>
              <div className="space-y-4 text-base md:text-lg">
                <p>
                  Nel cuore di Bologna, in Via Sant'Isaia, Roberto D'Annunzio Barberia offre un'esperienza di stile
                  unica, dove tradizione, maestria artigianale e innovazione si fondono con eleganza.
                </p>
                <p>
                  Dal 2011, siamo il punto di riferimento per chi cerca il meglio, riconosciuti come il miglior barbiere
                  della città da una clientela che non accetta compromessi.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Carousel Section */}
      <section id="galleria" className="py-16 bg-[#f5f5f0] overflow-hidden">
        <div className="container mx-auto px-4 max-w-full">
          <h2 className="text-2xl md:text-4xl font-bold text-[#1a2e1a] text-center mb-8 md:mb-12 font-serif">
            I Nostri <span className="text-[#8a9a5b]">Stili</span>
          </h2>
          <div className="relative overflow-hidden w-full">
            <div
              ref={carouselRef}
              className="flex gap-4 md:gap-8 overflow-x-auto scrollbar-hide pb-4 w-full"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
              <div className="flex-shrink-0 w-64 md:w-80 relative">
                <div className="h-64 md:h-80 rounded-lg overflow-hidden border-2 border-white/20 shadow-lg">
                  <Image src="/haircut-1.jpg" alt="Stile 1" fill className="object-cover" />
                </div>
                <p className="text-center text-[#1a2e1a] font-medium mt-3">Fade Moderno</p>
              </div>
              <div className="flex-shrink-0 w-64 md:w-80 relative">
                <div className="h-64 md:h-80 rounded-lg overflow-hidden border-2 border-white/20 shadow-lg">
                  <Image src="/haircut-2.jpg" alt="Stile 2" fill className="object-cover" />
                </div>
                <p className="text-center text-[#1a2e1a] font-medium mt-3">Taglio Classico</p>
              </div>
              <div className="flex-shrink-0 w-64 md:w-80 relative">
                <div className="h-64 md:h-80 rounded-lg overflow-hidden border-2 border-white/20 shadow-lg">
                  <Image src="/haircut-3.jpg" alt="Stile 3" fill className="object-cover" />
                </div>
                <p className="text-center text-[#1a2e1a] font-medium mt-3">Taglio Corto Strutturato</p>
              </div>
              <div className="flex-shrink-0 w-64 md:w-80 relative">
                <div className="h-64 md:h-80 rounded-lg overflow-hidden border-2 border-white/20 shadow-lg">
                  <Image src="/haircut-4.jpg" alt="Stile 4" fill className="object-cover" />
                </div>
                <p className="text-center text-[#1a2e1a] font-medium mt-3">Pompadour Moderno</p>
              </div>
              <div className="flex-shrink-0 w-64 md:w-80 relative">
                <div className="h-64 md:h-80 rounded-lg overflow-hidden border-2 border-white/20 shadow-lg">
                  <Image src="/haircut-5.jpg" alt="Stile 5" fill className="object-cover" />
                </div>
                <p className="text-center text-[#1a2e1a] font-medium mt-3">Undercut Elegante</p>
              </div>
              <div className="flex-shrink-0 w-64 md:w-80 relative">
                <div className="h-64 md:h-80 rounded-lg overflow-hidden border-2 border-white/20 shadow-lg">
                  <Image src="/haircut-6.jpg" alt="Stile 6" fill className="object-cover" />
                </div>
                <p className="text-center text-[#1a2e1a] font-medium mt-3">Texture Naturale</p>
              </div>
              {/* Duplicate first images to create seamless loop */}
              <div className="flex-shrink-0 w-64 md:w-80 relative">
                <div className="h-64 md:h-80 rounded-lg overflow-hidden border-2 border-white/20 shadow-lg">
                  <Image src="/haircut-1.jpg" alt="Stile 1" fill className="object-cover" />
                </div>
                <p className="text-center text-[#1a2e1a] font-medium mt-3">Fade Moderno</p>
              </div>
              <div className="flex-shrink-0 w-64 md:w-80 relative">
                <div className="h-64 md:h-80 rounded-lg overflow-hidden border-2 border-white/20 shadow-lg">
                  <Image src="/haircut-2.jpg" alt="Stile 2" fill className="object-cover" />
                </div>
                <p className="text-center text-[#1a2e1a] font-medium mt-3">Taglio Classico</p>
              </div>
            </div>
          </div>
          <div className="flex justify-center mt-6">
            <div className="w-16 h-1 bg-[#8a9a5b] rounded-full"></div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="servizi" className="py-16 bg-[#1a2e1a]">
        <div className="container mx-auto px-4 max-w-full">
          <h2 className="text-2xl md:text-4xl font-bold text-white text-center mb-8 md:mb-12 font-serif">
            I Nostri <span className="text-[#8a9a5b]">Servizi</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-4xl mx-auto">
            <div className="col-span-1 md:col-span-2 mb-6 md:mb-8">
              <p className="text-white text-center text-base md:text-lg">
                Ogni taglio di capelli è un'opera d'arte. I nostri esperti barbieri combinano abilità tradizionali e
                tecniche all'avanguardia per creare stili che si adattano perfettamente alla personalità e alle esigenze
                di ogni cliente.
              </p>
            </div>

            {services.map((service, index) => (
              <Card
                key={index}
                className="bg-[#2a3e2a] border-none shadow-xl hover:shadow-2xl transition-all duration-300 service-card relative overflow-hidden"
              >
                <CardContent className="p-4 md:p-6 relative z-10">
                  <div className="flex justify-between items-center mb-3 md:mb-4">
                    <h3 className="text-lg md:text-xl font-bold text-white">{service.name}</h3>
                    <span className="text-lg md:text-xl font-bold text-[#8a9a5b]">{service.price}</span>
                  </div>
                  <p className="text-gray-300 text-sm md:text-base">{service.description}</p>
                </CardContent>
                {renderServiceIcon(service.icon)}
              </Card>
            ))}

            <div className="col-span-1 md:col-span-2 mt-6 md:mt-8 text-center">
              <a
                href="tel:051333044"
                className="relative px-6 py-4 text-base md:text-lg font-bold rounded-md transition-all duration-1000 ease-in-out bg-[#1a2e1a] text-white border border-[#8a9a5b] group overflow-hidden neon-button inline-block w-full sm:w-auto"
              >
                <span className="relative z-10 text-lg md:text-xl tracking-wide">PRENOTA IL TUO TAGLIO</span>
                <span className="absolute inset-0 bg-[#1a2e1a] group-hover:bg-[#2a3e2a] transition-colors duration-300"></span>
                <span
                  className={`absolute inset-0 opacity-${isPulsing ? "70" : "30"} transition-opacity duration-1000 ease-in-out bg-gradient-to-r from-[#8a9a5b]/0 via-[#8a9a5b] to-[#8a9a5b]/0`}
                ></span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section - Mobile Optimized */}
      <section id="recensioni" className="py-16 bg-[#f5f5f0]">
        <div className="container mx-auto px-4 max-w-full">
          <h2 className="text-2xl md:text-4xl font-bold text-[#1a2e1a] text-center mb-8 md:mb-12 font-serif">
            Le Nostre <span className="text-[#8a9a5b]">Recensioni</span>
          </h2>

          {/* Mobile Reviews (Swipeable) */}
          <div className="md:hidden">
            <div className="relative aspect-[4/5] max-w-sm mx-auto">
              {reviews.map((review, index) => (
                <div
                  key={`mobile-${index}`}
                  className={`absolute inset-0 transition-all duration-1000 transform ${
                    index === currentReviewIndex
                      ? "opacity-100 translate-y-0 rotate-0"
                      : index === (currentReviewIndex - 1 + reviews.length) % reviews.length
                        ? "opacity-0 -translate-y-full -rotate-12"
                        : "opacity-0 translate-y-full"
                  }`}
                >
                  <Card className="bg-white border-2 border-[#8a9a5b] shadow-xl h-full">
                    <CardContent className="p-4 flex flex-col justify-between h-full">
                      <div>
                        <div className="flex mb-3">
                          {[...Array(review.rating)].map((_, i) => (
                            <Star key={i} className="h-5 w-5 fill-[#8a9a5b] text-[#8a9a5b]" />
                          ))}
                        </div>
                        <p className="text-gray-700 mb-4 text-base italic font-medium">"{review.text}"</p>
                      </div>
                      <p className="text-[#1a2e1a] font-bold text-right text-base">{review.name}</p>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
            <div className="flex justify-center mt-6 space-x-2">
              {reviews.map((_, index) => (
                <button
                  key={index}
                  className={`w-2 h-2 rounded-full ${
                    index === currentReviewIndex ? "bg-[#8a9a5b]" : "bg-[#8a9a5b]/30"
                  }`}
                  onClick={() => setCurrentReviewIndex(index)}
                  aria-label={`Recensione ${index + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Desktop Reviews (Grid) */}
          <div className="hidden md:grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {/* Facebook Reviews */}
            <div className="relative aspect-square">
              <h3 className="text-xl font-bold text-[#1a2e1a] mb-4 flex items-center">
                <span>Recensioni Facebook</span>
                <a
                  href="https://www.facebook.com/rdannunziobarberia/reviews"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-2 text-[#8a9a5b] hover:text-[#1a2e1a] transition-colors"
                >
                  <ExternalLink className="h-5 w-5" />
                </a>
              </h3>

              {reviews.slice(0, 2).map((review, index) => (
                <div
                  key={`fb-${index}`}
                  className={`absolute inset-0 transition-all duration-1000 transform ${
                    index === currentReviewIndex % 2
                      ? "opacity-100 translate-y-0 rotate-0"
                      : index === ((currentReviewIndex % 2) - 1 + 2) % 2
                        ? "opacity-0 -translate-y-full -rotate-12"
                        : "opacity-0 translate-y-full"
                  }`}
                >
                  <Card className="bg-white border-2 border-[#8a9a5b] shadow-xl h-full">
                    <CardContent className="p-6 flex flex-col justify-between h-full">
                      <div>
                        <div className="flex mb-4">
                          {[...Array(review.rating)].map((_, i) => (
                            <Star key={i} className="h-6 w-6 fill-[#8a9a5b] text-[#8a9a5b]" />
                          ))}
                        </div>
                        <p className="text-gray-700 mb-4 text-lg italic font-medium">"{review.text}"</p>
                      </div>
                      <p className="text-[#1a2e1a] font-bold text-right text-lg">{review.name}</p>
                    </CardContent>
                  </Card>
                  {index === currentReviewIndex % 2 && (
                    <div className="absolute -bottom-2 right-0 w-full h-4 bg-[#f5f5f0] transform rotate-1 origin-bottom-right z-10"></div>
                  )}
                </div>
              ))}
            </div>

            {/* Google Reviews */}
            <div className="relative aspect-square">
              <h3 className="text-xl font-bold text-[#1a2e1a] mb-4 flex items-center">
                <span>Recensioni Google Maps</span>
                <a
                  href="https://www.google.it/maps/place/Roberto+D'Annunzio+Barberia/@44.4942135,11.3309331,15z/data=!3m1!5s0x477fd49304513a63:0x69b5a3125a38b397!4m13!1m3!2m2!1sbarbiere+bologna!6e1!3m8!1s0x477fd4936dc949bb:0x65d6d5fed89890da!8m2!3d44.4935794!4d11.334758!9m1!1b1!15sChBiYXJiaWVyZSBib2xvZ25hWhIiEGJhcmJpZXJlIGJvbG9nbmGSAQtiYXJiZXJfc2hvcJoBJENoZERTVWhOTUc5blMwVkpRMEZuU1VOSGJ6WjFYMjFuUlJBQqoBXAoJL20vMDEycXliCggvbS8wOTZnMxABKgwiCGJhcmJpZXJlKAcyHxABIhvxlah_LgZOhkVlvK3KKtzyK-xJXv1FIEgaBMQyFBACIhBiYXJiaWVyZSBib2xvZ25h4AEA-gEECAAQHw!16s%2Fg%2F12jsk258r?entry=ttu&g_ep=EgoyMDI1MDQyMy4wIKXMDSoJLDEwMjExNDU1SAFQAw%3D%3D"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-2 text-[#8a9a5b] hover:text-[#1a2e1a] transition-colors"
                >
                  <ExternalLink className="h-5 w-5" />
                </a>
              </h3>

              {reviews.slice(2, 4).map((review, index) => (
                <div
                  key={`google-${index}`}
                  className={`absolute inset-0 transition-all duration-1000 transform ${
                    index === (currentReviewIndex + 1) % 2
                      ? "opacity-100 translate-y-0 rotate-0"
                      : index === (((currentReviewIndex + 1) % 2) - 1 + 2) % 2
                        ? "opacity-0 -translate-y-full -rotate-12"
                        : "opacity-0 translate-y-full"
                  }`}
                >
                  <Card className="bg-white border-2 border-[#8a9a5b] shadow-xl h-full">
                    <CardContent className="p-6 flex flex-col justify-between h-full">
                      <div>
                        <div className="flex mb-4">
                          {[...Array(review.rating)].map((_, i) => (
                            <Star key={i} className="h-6 w-6 fill-[#8a9a5b] text-[#8a9a5b]" />
                          ))}
                        </div>
                        <p className="text-gray-700 mb-4 text-lg italic font-medium">"{review.text}"</p>
                      </div>
                      <p className="text-[#1a2e1a] font-bold text-right text-lg">{review.name}</p>
                    </CardContent>
                  </Card>
                  {index === (currentReviewIndex + 1) % 2 && (
                    <div className="absolute -bottom-2 right-0 w-full h-4 bg-[#f5f5f0] transform rotate-1 origin-bottom-right z-10"></div>
                  )}
                </div>
              ))}
            </div>

            {/* Additional Reviews */}
            <div className="relative aspect-square">
              <h3 className="text-xl font-bold text-[#1a2e1a] mb-4 flex items-center">
                <span>Altre Recensioni</span>
              </h3>

              {reviews.slice(4, 6).map((review, index) => (
                <div
                  key={`other-${index}`}
                  className={`absolute inset-0 transition-all duration-1000 transform ${
                    index === (currentReviewIndex + 2) % 2
                      ? "opacity-100 translate-y-0 rotate-0"
                      : index === (((currentReviewIndex + 2) % 2) - 1 + 2) % 2
                        ? "opacity-0 -translate-y-full -rotate-12"
                        : "opacity-0 translate-y-full"
                  }`}
                >
                  <Card className="bg-white border-2 border-[#8a9a5b] shadow-xl h-full">
                    <CardContent className="p-6 flex flex-col justify-between h-full">
                      <div>
                        <div className="flex mb-4">
                          {[...Array(review.rating)].map((_, i) => (
                            <Star key={i} className="h-6 w-6 fill-[#8a9a5b] text-[#8a9a5b]" />
                          ))}
                        </div>
                        <p className="text-gray-700 mb-4 text-lg italic font-medium">"{review.text}"</p>
                      </div>
                      <p className="text-[#1a2e1a] font-bold text-right text-lg">{review.name}</p>
                    </CardContent>
                  </Card>
                  {index === (currentReviewIndex + 2) % 2 && (
                    <div className="absolute -bottom-2 right-0 w-full h-4 bg-[#f5f5f0] transform rotate-1 origin-bottom-right z-10"></div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer with Info - Mobile Optimized */}
      <section id="contatti" className="py-12 bg-[#1a2e1a] text-white">
        <div className="container mx-auto px-4 max-w-full">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4 font-serif">Roberto D'Annunzio Barberia</h3>
              <p className="mb-4 text-white/80 italic">
                Da oltre 10 anni il punto di riferimento per l'eccellenza a Bologna.
              </p>
              <p className="mb-2">Via Sant'Isaia 3, Bologna</p>
              <p className="mb-4">
                Tel:{" "}
                <a href="tel:051333044" className="hover:text-[#8a9a5b]">
                  051 333 044
                </a>
              </p>
              <a
                href="tel:051333044"
                className="relative px-6 py-3 text-sm font-bold rounded-md transition-all duration-1000 ease-in-out bg-[#1a2e1a] text-white border border-[#8a9a5b] group overflow-hidden neon-button mb-4 inline-block w-full sm:w-auto text-center"
              >
                <span className="relative z-10 text-lg">PRENOTA ORA</span>
                <span className="absolute inset-0 bg-[#1a2e1a] group-hover:bg-[#2a3e2a] transition-colors duration-300"></span>
                <span
                  className={`absolute inset-0 opacity-${isPulsing ? "70" : "30"} transition-opacity duration-1000 ease-in-out bg-gradient-to-r from-[#8a9a5b]/0 via-[#8a9a5b] to-[#8a9a5b]/0`}
                ></span>
              </a>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-4 font-serif">Orari di Apertura</h3>
              <ul className="space-y-2">
                <li className="flex justify-between">
                  <span>Lunedì:</span>
                  <span>Chiuso</span>
                </li>
                <li className="flex justify-between">
                  <span>Martedì - Venerdì:</span>
                  <span>10:00 - 19:30</span>
                </li>
                <li className="flex justify-between">
                  <span>Sabato:</span>
                  <span>09:00 - 18:00</span>
                </li>
                <li className="flex justify-between">
                  <span>Domenica:</span>
                  <span>Chiuso</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-4 font-serif">Dove Siamo</h3>
              <div className="relative w-full h-[200px] rounded-md overflow-hidden border-2 border-[#8a9a5b] shadow-lg">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2846.1087433493774!2d11.332572076537668!3d44.49357937899378!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x477fd4936dc949bb%3A0x65d6d5fed89890da!2sRoberto%20D&#39;Annunzio%20Barberia!5e0!3m2!1sit!2sit"
                  width="100%"
                  height="200"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Roberto D'Annunzio Barberia Location"
                  className="filter grayscale-[30%] contrast-[110%] max-w-full"
                ></iframe>
              </div>
              <div className="mt-4">
                <a
                  href="https://www.google.com/maps/dir//Roberto+D'Annunzio+Barberia,+Via+Sant'Isaia,+3,+40123+Bologna+BO/@44.4935794,11.334758,15z/data=!4m16!1m6!3m5!1s0x477fd4936dc949bb:0x65d6d5fed89890da!2sRoberto+D'Annunzio+Barberia!8m2!3d44.4935794!4d11.334758!4m8!1m0!1m5!1m1!1s0x477fd4936dc949bb:0x65d6d5fed89890da!2m2!1d11.334758!2d44.4935794!3e3"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm flex items-center justify-center text-white hover:text-[#8a9a5b] transition-colors"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="mr-1"
                  >
                    <path d="M9 18l6-6-6-6" />
                  </svg>
                  Indicazioni stradali
                </a>
              </div>
            </div>
          </div>

          {/* Social Media Bar */}
          <div className="mt-12 pt-6 border-t border-white/20">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <p className="text-sm mb-4 md:mb-0">
                © {new Date().getFullYear()} Roberto D'Annunzio Barberia. Tutti i diritti riservati.
              </p>
              <div className="flex space-x-6">
                <Link
                  href="#"
                  className="h-10 w-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#8a9a5b] transition-colors"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-5 w-5"
                  >
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                  </svg>
                </Link>
                <Link
                  href="#"
                  className="h-10 w-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#8a9a5b] transition-colors"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-5 w-5"
                  >
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                  </svg>
                </Link>
                <Link
                  href="#"
                  className="h-10 w-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#8a9a5b] transition-colors"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-5 w-5"
                  >
                    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
