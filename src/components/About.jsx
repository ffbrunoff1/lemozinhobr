import React from 'react'
import { motion } from 'framer-motion'
import { Gamepad2, Users, Download, Star, Trophy, Shield } from 'lucide-react'

export default function About() {
  const stats = [
    { icon: Gamepad2, label: 'Jogos Modificados', value: '500+', color: 'from-blue-500 to-cyan-500' },
    { icon: Download, label: 'Downloads', value: '50K+', color: 'from-green-500 to-emerald-500' },
    { icon: Users, label: 'Usuários Ativos', value: '10K+', color: 'from-purple-500 to-pink-500' },
    { icon: Star, label: 'Avaliação', value: '4.9', color: 'from-yellow-500 to-orange-500' }
  ]

  const features = [
    {
      icon: Shield,
      title: 'Arquivos Verificados',
      description: 'Todos os jogos são testados e livres de vírus, garantindo a segurança do seu console.'
    },
    {
      icon: Trophy,
      title: 'Qualidade Premium',
      description: 'Patches e mods de alta qualidade, desenvolvidos por especialistas na comunidade Xbox.'
    },
    {
      icon: Download,
      title: 'Downloads Rápidos',
      description: 'Servidores otimizados para downloads rápidos e estáveis, sem limites de velocidade.'
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6
      }
    }
  }

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Sobre o lemozinhobr
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Há mais de 5 anos dedicado à comunidade Xbox 360, oferecendo os melhores jogos modificados, 
            patches exclusivos e conteúdo gratuito. Nossa missão é manter vivo o legado do Xbox 360 
            com qualidade e segurança.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20"
        >
          {stats.map((stat, index) => {
            const IconComponent = stat.icon
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 text-center"
              >
                <div className={`w-16 h-16 bg-gradient-to-r ${stat.color} rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                  <IconComponent className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</h3>
                <p className="text-gray-600 font-medium">{stat.label}</p>
              </motion.div>
            )
          })}
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-8"
        >
          {features.map((feature, index) => {
            const IconComponent = feature.icon
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ scale: 1.05, y: -10 }}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 text-center"
              >
                <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <IconComponent className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </motion.div>
            )
          })}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-8 md:p-12 text-center"
        >
          <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Junte-se à Nossa Comunidade
          </h3>
          <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
            Faça parte da maior comunidade brasileira de Xbox 360. Receba atualizações exclusivas, 
            acesso antecipado a novos lançamentos e participe das discussões com outros gamers.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white text-blue-600 px-8 py-4 rounded-xl font-bold text-lg hover:shadow-lg transition-all duration-300"
          >
            Começar Agora
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}