// 统一页面容器：max-w 1200 / 水平 padding 32 / 顶 64 / 底 72（对齐 tokens.md 留白克制原则）。
// 内容从顶部流动（不再垂直居中），短页用 mt-auto 把结论卡推到底部撑满，消除大片空白；
// 内容高于视口时容器自然撑高、从顶部正常流动，不会裁切。
export default function PageShell({ children, className = '' }) {
  return (
    <div className="min-h-[calc(100vh-56px)] bg-zx-bg flex flex-col">
      <div className={`mx-auto w-full max-w-[1200px] px-8 pt-16 pb-[72px] flex-1 flex flex-col ${className}`}>
        {children}
      </div>
    </div>
  )
}
