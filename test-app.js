const puppeteer = require('puppeteer');

async function testApp() {
  console.log('开始测试应用...');
  
  const browser = await puppeteer.launch({ 
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  
  try {
    const page = await browser.newPage();
    
    // 监听控制台错误
    page.on('console', msg => {
      if (msg.type() === 'error') {
        console.error('页面错误:', msg.text());
      }
    });
    
    // 监听页面错误
    page.on('pageerror', error => {
      console.error('页面异常:', error.message);
    });
    
    console.log('正在访问应用...');
    await page.goto('http://localhost:5173', { 
      waitUntil: 'networkidle0',
      timeout: 10000 
    });
    
    // 等待页面加载
    await page.waitForTimeout(2000);
    
    // 检查页面标题
    const title = await page.title();
    console.log('页面标题:', title);
    
    // 检查是否有错误信息
    const errorElements = await page.$$('[class*="error"], [class*="Error"]');
    if (errorElements.length > 0) {
      console.log('发现错误元素数量:', errorElements.length);
    } else {
      console.log('未发现错误元素');
    }
    
    // 检查表格是否正常显示
    const tableElements = await page.$$('.ant-table');
    console.log('表格元素数量:', tableElements.length);
    
    // 检查加载状态
    const spinElements = await page.$$('.ant-spin');
    console.log('加载状态元素数量:', spinElements.length);
    
    console.log('测试完成！');
    
  } catch (error) {
    console.error('测试过程中出现错误:', error.message);
  } finally {
    await browser.close();
  }
}

// 检查是否需要安装 puppeteer
const fs = require('fs');
const path = require('path');

if (!fs.existsSync(path.join(__dirname, 'node_modules', 'puppeteer'))) {
  console.log('需要安装 puppeteer 进行测试...');
  console.log('运行: npm install puppeteer');
} else {
  testApp();
}