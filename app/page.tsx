"use client"
import Image from "next/image";
import { useState } from "react";
import { ToastContainer, toast } from 'react-toastify';
import { Mail, Send, Sparkles, CheckCircle2 } from 'lucide-react';

export default function Home() {
  const [email, setEmail] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [isFocused, setIsFocused] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); 
    setIsLoading(true)
  
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      })
      if (res.ok) { 
        const data = await res.json()
        toast.success("Vous êtes bien abonné !")
        setEmail("")
      } else {
        const data = await res.json()
        toast.error(data.error || "Une erreur est survenue. Veuillez réessayer.")
      }
      setIsLoading(false)
    } catch (error) {
      toast.error("Une erreur est survenue. Veuillez réessayer.")
      setIsLoading(false)
    }
  }

  return (
    <div className="relative flex flex-col justify-center items-center min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 px-4 overflow-hidden">
      
      {/* Éléments de fond décoratifs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>
     
      <ToastContainer 
        position="top-center"
        autoClose={3000}
        hideProgressBar={false}
        closeOnClick
        pauseOnHover
        draggable
        theme="dark"
        className="mt-4"
      />

      <div className="relative max-w-2xl w-full">
        {/* Badge */}
        <div className="flex justify-center mb-6 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20 rounded-full backdrop-blur-sm">
            <Sparkles className="w-4 h-4 text-blue-400" />
            <span className="text-sm font-medium text-blue-300">Newsletter Exclusive</span>
          </div>
        </div>

        {/* Card principale */}
        <div className="group relative bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-xl rounded-3xl border border-slate-700/50 overflow-hidden shadow-2xl transition-all duration-500 hover:shadow-blue-500/20 hover:border-slate-600/50">
          
          {/* Effet de brillance au survol */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
          
          {/* Image de couverture */}
          <div className="relative h-56 md:h-64 w-full overflow-hidden">
            <div 
              className="absolute inset-0 bg-[url('/img.jpg')] bg-cover bg-center transform group-hover:scale-105 transition-transform duration-700"
            ></div>
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent"></div>
            
            {/* Icône flottante */}
            <div className="absolute top-6 right-6 p-3 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 shadow-lg">
              <Mail className="w-6 h-6 text-white" />
            </div>
          </div>

          {/* Contenu */}
          <div className="relative p-8 md:p-10">
            <h1 className="text-3xl md:text-5xl font-bold bg-gradient-to-r from-white via-blue-100 to-purple-200 bg-clip-text text-transparent mb-4 leading-tight">
              Abonne-toi à ma newsletter
            </h1>
            
            <p className="text-slate-300 text-base md:text-lg mb-8 leading-relaxed">
              Recevez des astuces exclusives pour améliorer vos compétences en programmation 
              directement dans votre boîte mail, tous les jours.
            </p>

            {/* Liste des avantages */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-8">
              {[
                "Conseils quotidiens",
                "Ressources exclusives",
                "Projets pratiques",
                "Communauté active"
              ].map((benefit, index) => (
                <div key={index} className="flex items-center gap-2 text-sm text-slate-400">
                  <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0" />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>

            {/* Formulaire */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className={`relative transition-all duration-300 ${isFocused ? 'scale-[1.02]' : ''}`}>
                <input
                  type="email"
                  required
                  className="w-full px-5 py-4 bg-slate-800/50 border-2 border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:bg-slate-800/80 transition-all duration-300"
                  placeholder="ericdev@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                />
                <Mail className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
              </div>
              
              <button 
                type="submit"
                disabled={isLoading}
                className="group/btn w-full py-4 px-6 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-semibold rounded-xl shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 relative overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-2">
                  {isLoading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      <span>Inscription en cours...</span>
                    </>
                  ) : (
                    <>
                      <span>S'abonner maintenant</span>
                      <Send className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                    </>
                  )}
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300"></div>
              </button>
            </form>

            {/* Note de confidentialité */}
            <div className="flex items-center justify-center gap-2 mt-6 text-xs text-slate-500">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span>Pas de spam, promis ! Désinscription en un clic.</span>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mt-8 px-4">
          {[
            { label: "Abonnés", value: "12k+" },
            { label: "Taux d'ouverture", value: "94%" },
            { label: "Satisfaction", value: "4.9/5" }
          ].map((stat, index) => (
            <div key={index} className="text-center p-4 bg-slate-800/30 backdrop-blur-sm rounded-xl border border-slate-700/30">
              <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-xs text-slate-400">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}