import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Calendar, Clock, Download, Share2, User, Tag } from 'lucide-react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { getPostBySlug, getRelatedPosts } from '../data/mockPosts'

export default function PostPage() {
  const { slug } = useParams()
  const post = getPostBySlug(slug)
  const relatedPosts = getRelatedPosts(slug, 3)

  if (!post) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Post não encontrado</h1>
          <Link to="/" className="text-blue-600 hover:text-blue-700">
            Voltar ao início
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <main className="pt-20">
        <motion.article
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
        >
          <div className="mb-8">
            <Link
              to="/"
              className="inline-flex items-center space-x-2 text-blue-600 hover:text-blue-700 transition-colors mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Voltar ao blog</span>
            </Link>

            <div className="mb-6">
              <span className="inline-block bg-gradient-to-r from-blue-500 to-purple-500 text-white px-4 py-2 rounded-full text-sm font-semibold mb-4">
                {post.category}
              </span>
              
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-6">
                {post.title}
              </h1>

              <div className="flex flex-wrap items-center gap-6 text-gray-600 mb-8">
                <div className="flex items-center space-x-2">
                  <User className="w-4 h-4" />
                  <span>lemozinhobr</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4" />
                  <span>{post.date}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="w-4 h-4" />
                  <span>{post.readTime}</span>
                </div>
              </div>

              <div className="flex space-x-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center space-x-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300"
                >
                  <Download className="w-4 h-4" />
                  <span>Download</span>
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center space-x-2 bg-gray-100 text-gray-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-200 transition-all duration-300"
                >
                  <Share2 className="w-4 h-4" />
                  <span>Compartilhar</span>
                </motion.button>
              </div>
            </div>
          </div>

          <div className="relative mb-12">
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-96 object-cover rounded-2xl shadow-lg"
            />
          </div>

          <div className="prose prose-lg max-w-none">
            <p className="text-xl text-gray-700 leading-relaxed mb-8">
              {post.excerpt}
            </p>

            <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-8 rounded-2xl mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">📋 Informações do Jogo</h2>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <strong>Plataforma:</strong> Xbox 360 RGH/XPLOIT
                </div>
                <div>
                  <strong>Tamanho:</strong> 8.2 GB
                </div>
                <div>
                  <strong>Idioma:</strong> Português (Brasil)
                </div>
                <div>
                  <strong>Formato:</strong> .XEX (Pronto para uso)
                </div>
              </div>
            </div>

            <h2>🎮 Sobre o Jogo</h2>
            <p>
              {post.content || `Este é um dos jogos mais procurados para Xbox 360, oferecendo uma experiência única 
              e envolvente. Com gráficos impressionantes e jogabilidade refinada, este título se destaca como 
              uma das melhores opções para sua coleção.`}
            </p>

            <h2>⚙️ Requisitos e Instalação</h2>
            <p>
              Para jogar este título, você precisará de um Xbox 360 com RGH ou XPLOIT instalado. 
              O processo de instalação é simples e direto:
            </p>
            
            <ol>
              <li>Faça o download do arquivo .XEX</li>
              <li>Copie para seu Xbox 360 via FTP ou pendrive</li>
              <li>Execute o jogo através do dashboard personalizado</li>
              <li>Divirta-se jogando!</li>
            </ol>

            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 my-8">
              <h3 className="text-lg font-semibold text-yellow-800 mb-2">⚠️ Importante</h3>
              <p className="text-yellow-700">
                Este conteúdo é destinado apenas para fins educacionais e de preservação digital. 
                Certifique-se de possuir uma cópia original do jogo antes de fazer o download.
              </p>
            </div>

            <h2>🏆 Características Destacadas</h2>
            <ul>
              <li>Gráficos otimizados para Xbox 360</li>
              <li>Jogabilidade fluida e responsiva</li>
              <li>Suporte completo em português brasileiro</li>
              <li>Compatível com todos os dashboards RGH</li>
              <li>Arquivo testado e livre de vírus</li>
            </ul>
          </div>

          <div className="mt-12 pt-8 border-t border-gray-200">
            <div className="flex items-center space-x-2 mb-4">
              <Tag className="w-5 h-5 text-gray-600" />
              <span className="font-semibold text-gray-700">Tags:</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {post.tags && post.tags.map((tag, index) => (
                <span
                  key={index}
                  className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm hover:bg-gray-200 transition-colors cursor-pointer"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </motion.article>

        {relatedPosts.length > 0 && (
          <section className="bg-gray-50 py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                Posts Relacionados
              </h2>
              
              <div className="grid md:grid-cols-3 gap-8">
                {relatedPosts.map((relatedPost) => (
                  <motion.article
                    key={relatedPost.id}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    <div className="relative overflow-hidden">
                      <img
                        src={relatedPost.image}
                        alt={relatedPost.title}
                        className="w-full h-48 object-cover transition-transform duration-500 hover:scale-110"
                      />
                      <div className="absolute top-4 left-4">
                        <span className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                          {relatedPost.category}
                        </span>
                      </div>
                    </div>
                    
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-gray-900 mb-3 hover:text-blue-600 transition-colors">
                        {relatedPost.title}
                      </h3>
                      
                      <p className="text-gray-600 mb-4 leading-relaxed">
                        {relatedPost.excerpt}
                      </p>
                      
                      <Link
                        to={`/post/${relatedPost.slug}`}
                        className="inline-flex items-center space-x-2 text-blue-600 font-semibold hover:text-blue-700 transition-colors"
                      >
                        <span>Ler mais</span>
                        <ArrowLeft className="w-4 h-4 rotate-180" />
                      </Link>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      
      <Footer />
    </div>
  )
}