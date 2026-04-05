const { execSync } = require('child_process');

try {
  console.log('正在安装依赖...');
  execSync('npm install', { stdio: 'inherit' });
  console.log('依赖安装成功！');
} catch (error) {
  console.error('依赖安装失败:', error.message);
  process.exit(1);
}