import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Gamepad2, Mail, Heart } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const footerLinks = [
    {
      title: 'Categorias',
      links: [
        { name: 'Xbox 360 RGH', href: '/categoria/rgh' },
        { name: 'FIFA', href: '/categoria/fifa' },
        { name: 'PES', href: '/categoria/pes' },
        { name: 'Action Games', href: '/categoria/action' },
        { name: 'Adventure', href: '/categoria/adventure' }
      ]
    },
    {
      title: 'Suporte',
      links: [
        { name: 'Como Instalar', href: '/guia-instalacao' },
        { name: 'FAQ', href: '/faq' },
        { name: 'Contato', href: '#contact' },
        { name: 'Reportar Bug', href: '/reportar' },
        { name: 'Política de Privacidade', href: '/privacidade' }
      ]
    },
    {
      title: 'Recursos',
      links: [
        { name: 'Downloads', href: '/downloads' },
        { name: 'Tutoriais', href: '/tutoriais' },
        { name: 'Comunidade', href: '/comunidade' },
        { name: 'Novidades', href: '/novidades' },
        { name: 'Blog Archive', href: '/arquivo' }
      ]
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  }

  return (
    <footer className="bg-gradient-to-br from-gray-900 to-blue-900 text-white pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-12">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12"
        >
          <motion.div variants={itemVariants} className="lg:col-span-1">
            <Link to="/" className="flex items-center space-x-3 mb-6">
              <motion.div
                whileHover={{ scale: 1.1, rotate: 360 }}
                transition={{ duration: 0.5 }}
                className="bg-gradient-to-r from-blue-500 to-purple-500 p-3 rounded-xl"
              >
                <Gamepad2 className="w-8 h-8 text-white" />
              </motion.div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-white">
                  lemozinhobr
                </span>
                <span className="text-sm font-medium text-blue-300">
                  Xbox 360 Blog
                </span>
              </div>
            </Link>
            
            <p className="text-gray-300 leading-relaxed mb-6">
              O destino definitivo para jogos Xbox 360 modificados, patches exclusivos 
              e conteúdo premium. Mantendo vivo o legado do Xbox 360 no Brasil.
            </p>

            <div className="flex items-center space-x-2 text-blue-300">
              <Mail className="w-5 h-5" />
              <span className="text-sm">Contato via formulário</span>
            </div>
          </motion.div>

          {footerLinks.map((section, index) => (
            <motion.div key={section.title} variants={itemVariants}>
              <h3 className="text-xl font-bold text-white mb-6">{section.title}</h3>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.href}
                      className="text-gray-300 hover:text-blue-300 transition-colors duration-300 text-sm block"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16 pt-8 border-t border-gray-700"
        >
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-6 text-sm text-gray-300">
              <p>© {currentYear} lemozinhobr. Todos os direitos reservados.</p>
              <div className="flex items-center space-x-1">
                <span>Criado com</span>
                <Heart className="w-4 h-4 text-red-500 mx-1" />
                <span>por</span>
                <a 
                  href="https://papum.ai" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:text-blue-300 transition-colors"
                >
                  <em>Papum</em>
                </a>
              </div>
            </div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-2 rounded-lg"
            >
              <Gamepad2 className="w-4 h-4" />
              <span className="text-sm font-semibold">Xbox 360 Forever</span>
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-8 text-center"
        >
          <p className="text-xs text-gray-400">
            Este site é destinado apenas para fins educacionais e de preservação digital. 
            Todos os direitos dos jogos pertencem aos seus respectivos desenvolvedores.
          </p>
        </motion.div>
      </div>
    </footer>
  )
}