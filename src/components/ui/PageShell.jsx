// 统一页面容器：max-w 1120 / 水平 padding 32 / 顶栏偏移下占满视口高度。
// 内容在视口内垂直居中，短页面不再在底部留下大片空白（对齐留白克制原则）；
// 内容高于视口时容器自然撑高、从顶部正常流动，不会裁切。
export default function PageShell({ children, className = '' }) {
  return (
    <div className="min-h-[calc(100vh-56px)] bg-zx-bg flex flex-col justify-center">
      <div className={`mx-auto w-full max-w-[1120px] px-8 py-16 ${className}`}>
        {children}
      </div>
    </div>
  )
}
