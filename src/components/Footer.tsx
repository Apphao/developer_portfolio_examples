const Footer = () => {
  return (
    <footer className="py-8 bg-gray-900">
      <div className="container mx-auto px-4 text-center">
        <p className="text-gray-400 mb-4">
          © {new Date().getFullYear()} 我的作品集. 保留所有权利.
        </p>
        <div className="flex justify-center space-x-4">
          <a href="#hero" className="text-gray-400 hover:text-white transition-colors">
            回到顶部
          </a>
          <a href="#about" className="text-gray-400 hover:text-white transition-colors">
            关于我
          </a>
          <a href="#projects" className="text-gray-400 hover:text-white transition-colors">
            项目
          </a>
          <a href="#contact" className="text-gray-400 hover:text-white transition-colors">
            联系我
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer