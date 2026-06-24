// 统一页面容器：max-w 1120 / padding 64-32-72 / 顶栏偏移下的最小高度。
// center=true 时内容垂直居中（用于内容较少、需要居中的页），但不过度居中成 PPT 空页。
export default function PageShell({ children, center = false, className = '' }) {
  return (
    <div className="min-h-[calc(100vh-56px)] bg-zx-bg">
      <div
        className={[
          'mx-auto w-full max-w-[1120px] px-8 pt-16 pb-[72px]',
          center ? 'min-h-[calc(100vh-56px)] flex flex-col justify-center' : '',
          className,
        ].join(' ')}
      >
        {children}
      </div>
    </div>
  )
}
