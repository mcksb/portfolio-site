function ArrowIcon() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M2.07102 11.3494L0.963068 10.2415L9.2017 1.98864H2.83807L2.85227 0.454545H11.8438V9.46023H10.2955L10.3097 3.09659L2.07102 11.3494Z"
        fill="currentColor"
      />
    </svg>
  )
}

export function Footer() {
  return (
    <>
      <footer className="grid grid-cols-3 max-h-[30px] border-t">
        <div className="col-span-1 bg-green-700"></div>
        <div className="col-span-1 bg-white"></div>
        <div className="col-span-1 bg-orange-400 flex justify-end items-center px-2 py-1">
          <p className="text-slate-800 text-[12px] sm:text-[14px]">
            © {new Date().getFullYear()} MIT Licensed
          </p>
        </div>
      </footer>
    </>
  )
}
