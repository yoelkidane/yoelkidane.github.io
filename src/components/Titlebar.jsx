export default function Titlebar(){
  return (
    <div className="titlebar select-none">
      <div className="flex items-center gap-2">
        <div className="flex gap-1.5 mr-2">
          <span className="size-3 rounded-full bg-[#ff5f56] inline-block"></span>
          <span className="size-3 rounded-full bg-[#ffbd2e] inline-block"></span>
          <span className="size-3 rounded-full bg-[#27c93f] inline-block"></span>
        </div>
        <div className="text-xs opacity-80">Yoel - VS Code Portfolio</div>
      </div>
    </div>
  )
}
