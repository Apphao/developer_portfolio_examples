import { motion } from 'framer-motion'
import { skills } from '../data/skills.tsx'

const About = () => {
  return (
    <section id="about" className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
            <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              关于我
            </span>
          </h2>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-gray-300 mb-6 text-lg">
                我是一名热爱编程的前端开发工程师，拥有 [X] 年的开发经验。
                我擅长使用 React、TypeScript 和 Tailwind CSS 构建现代化的 web 应用。
              </p>
              <p className="text-gray-300 mb-6 text-lg">
                我喜欢不断学习新技术，提升自己的编程能力。
                在工作中，我注重代码质量和用户体验，努力创造出既美观又实用的产品。
              </p>
            </div>
            
            <div>
              <h3 className="text-xl font-semibold mb-4">技能</h3>
              <div className="grid grid-cols-2 gap-4">
                {skills.map((skill, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="bg-gray-800 p-4 rounded-lg"
                  >
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mr-3">
                        {skill.icon}
                      </div>
                      <span>{skill.name}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default About