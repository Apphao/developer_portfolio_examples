import { motion } from 'framer-motion'

const Hero = () => {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center pt-20">
      <div className="container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              你好，我是 [你的名字]
            </span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-300">
            一名前端开发工程师，专注于构建美观、高效的 web 应用
          </p>
          <div className="w-32 h-32 md:w-40 md:h-40 mx-auto mb-8">
            <img 
              src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20developer%20avatar%20portrait&image_size=square" 
              alt="头像" 
              className="w-full h-full rounded-full object-cover border-4 border-blue-500 shadow-lg"
            />
          </div>
          <motion.a
            href="#projects"
            className="inline-block bg-gradient-to-r from-blue-500 to-purple-600 px-8 py-3 rounded-full font-medium hover:opacity-90 transition-opacity"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            查看我的项目
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero