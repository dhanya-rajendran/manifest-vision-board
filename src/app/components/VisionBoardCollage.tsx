export default function VisionBoardCollage() {
  return (
    <div
      className="relative mx-auto max-w-5xl w-full min-h-[680px] md:min-h-[760px] rounded-2xl shadow-xl overflow-hidden"
      style={{
        backgroundColor: '#c89b6d',
        backgroundImage:
          'radial-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), radial-gradient(rgba(0,0,0,0.06) 1px, transparent 1px)',
        backgroundSize: '6px 6px, 6px 6px',
        backgroundPosition: '0 0, 3px 3px',
        boxShadow:
          'inset 0 20px 40px rgba(0,0,0,0.15), inset 0 -20px 40px rgba(0,0,0,0.12)'
      }}
    >
      {/* Header: magazine cut-out style */}
      <div className="absolute left-1/2 -translate-x-1/2 top-6 flex items-end gap-1 select-none">
        {['v','i','s','i','o','n'].map((ch, i) => (
          <span
            key={`vision-${i}`}
            className="inline-block px-2 py-1 text-3xl md:text-4xl font-black tracking-wider shadow-md"
            style={{
              transform: `rotate(${[-5,3,-2,4,-3,6][i]}deg)`,
              background: ['#f39c12','#e74c3c','#9b59b6','#1abc9c','#2ecc71','#3498db'][i],
              color: '#fff',
              textShadow: '0 1px 0 rgba(0,0,0,0.3)'
            }}
          >
            {ch.toUpperCase()}
          </span>
        ))}
        <span className="mx-3" />
        {['b','o','a','r','d'].map((ch, i) => (
          <span
            key={`board-${i}`}
            className="inline-block px-2 py-1 text-3xl md:text-4xl font-black tracking-wider shadow-md"
            style={{
              transform: `rotate(${[6,-4,3,-2,5][i]}deg)`,
              background: ['#16a085','#2c3e50','#f1c40f','#2980b9','#8e44ad'][i],
              color: '#fff',
              textShadow: '0 1px 0 rgba(0,0,0,0.3)'
            }}
          >
            {ch.toUpperCase()}
          </span>
        ))}
      </div>

      {/* Pins for header string */}
      <div className="absolute top-4 left-[20%] w-5 h-5 rounded-full bg-gray-300 shadow-xl" />
      <div className="absolute top-10 left-[32%] w-5 h-5 rounded-full bg-gray-300 shadow-xl" />
      <div className="absolute top-8 left-[56%] w-5 h-5 rounded-full bg-gray-300 shadow-xl" />
      <div className="absolute top-6 left-[72%] w-5 h-5 rounded-full bg-gray-300 shadow-xl" />

      {/* Section: BIG GOALS */}
      <section
        className="absolute left-6 top-24 w-64 md:w-72 bg-white/85 backdrop-blur-sm border border-neutral-200 shadow-lg rotate-[-3deg]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg, transparent, transparent 28px, rgba(0,0,0,0.05) 29px)',
        }}
      >
        <div className="p-4">
          <h3 className="font-semibold tracking-wide text-sm">BIG GOALS</h3>
          <div className="mt-3 grid grid-cols-3 gap-2">
            <div className="relative h-16 bg-red-500 shadow-md rounded-sm">
              <span className="absolute inset-0 flex items-center justify-center text-white font-semibold text-xs md:text-sm">
                Big
              </span>
            </div>
            <div className="relative h-16 bg-green-600 shadow-md rounded-sm">
              <span className="absolute inset-0 flex items-center justify-center text-white font-semibold text-xs md:text-sm">
                Goals
              </span>
            </div>
            <div className="relative h-16 bg-blue-600 shadow-md rounded-sm">
              <span className="absolute inset-0 flex items-center justify-center text-white font-semibold text-xs md:text-sm">
                Vision
              </span>
            </div>
          </div>
        </div>
        <div className="absolute -top-3 left-8 w-6 h-6 rounded-full bg-gray-300 shadow-xl" />
      </section>

      {/* Section: CAREER & BUSINESS */}
      <section
        className="absolute right-6 top-24 w-64 md:w-72 bg-neutral-50 border border-neutral-300 shadow-lg rotate-[2deg]"
      >
        <div className="p-4">
          <h3 className="font-semibold tracking-wide text-sm">CAREER & BUSINESS</h3>
          <div className="mt-3 grid grid-cols-3 gap-2">
            <div className="relative h-16 bg-orange-500 shadow-md rounded-sm">
              <span className="absolute inset-0 flex items-center justify-center text-white font-semibold text-xs md:text-sm">
                Career
              </span>
            </div>
            <div className="relative h-16 bg-blue-600 shadow-md rounded-sm">
              <span className="absolute inset-0 flex items-center justify-center text-white font-semibold text-xs md:text-sm">
                Business
              </span>
            </div>
            <div className="relative h-16 bg-green-600 shadow-md rounded-sm">
              <span className="absolute inset-0 flex items-center justify-center text-white font-semibold text-xs md:text-sm">
                Growth
              </span>
            </div>
          </div>
        </div>
        <div className="absolute -top-3 right-10 w-6 h-6 rounded-full bg-yellow-500 shadow-xl" />
      </section>

      {/* Section: FINANCE & WEALTH */}
      <section
        className="absolute left-10 top-[310px] w-64 md:w-72 bg-white border border-neutral-300 shadow-lg rotate-[1deg]"
        style={{ borderRadius: '8px 8px 40px 8px' }}
      >
        <div className="p-4">
          <h3 className="font-semibold tracking-wide text-sm">FINANCE & WEALTH</h3>
          <div className="mt-3 grid grid-cols-3 gap-2">
            <div className="relative h-16 bg-orange-500 shadow-md rounded-sm">
              <span className="absolute inset-0 flex items-center justify-center text-white font-semibold text-xs md:text-sm">
                Finance
              </span>
            </div>
            <div className="relative h-16 bg-blue-600 shadow-md rounded-sm">
              <span className="absolute inset-0 flex items-center justify-center text-white font-semibold text-xs md:text-sm">
                Wealth
              </span>
            </div>
            <div className="relative h-16 bg-green-600 shadow-md rounded-sm">
              <span className="absolute inset-0 flex items-center justify-center text-white font-semibold text-xs md:text-sm">
                Savings
              </span>
            </div>
          </div>
        </div>
        <div className="absolute -top-3 left-8 w-6 h-6 rounded-full bg-blue-500 shadow-xl" />
      </section>

      {/* Section: HEALTH, WELLNESS & SELF-GROWTH */}
      <section
        className="absolute right-10 top-[300px] w-64 md:w-72 bg-white border border-neutral-300 shadow-lg rotate-[-2deg]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg, rgba(0,0,0,0.06) 0, rgba(0,0,0,0.06) 1px, transparent 1px, transparent 28px)',
        }}
      >
        <div className="p-4">
          <h3 className="font-semibold tracking-wide text-sm">HEALTH, WELLNESS & SELF-GROWTH</h3>
          <div className="mt-3 grid grid-cols-3 gap-2">
            <div className="relative h-16 bg-red-500 shadow-md rounded-sm">
              <span className="absolute inset-0 flex items-center justify-center text-white font-semibold text-xs md:text-sm">
                Health
              </span>
            </div>
            <div className="relative h-16 bg-blue-600 shadow-md rounded-sm">
              <span className="absolute inset-0 flex items-center justify-center text-white font-semibold text-xs md:text-sm">
                Wellness
              </span>
            </div>
            <div className="relative h-16 bg-green-600 shadow-md rounded-sm">
              <span className="absolute inset-0 flex items-center justify-center text-white font-semibold text-xs md:text-sm">
                Self-Growth
              </span>
            </div>
          </div>
        </div>
        <div className="absolute -top-3 right-10 w-6 h-6 rounded-full bg-red-600 shadow-xl" />
      </section>

      {/* Polaroids */}
      <div className="absolute left-1/2 -translate-x-1/2 bottom-8 flex items-end gap-6">
        <div className="relative w-40 h-44 bg-white shadow-2xl rotate-[-6deg]">
          <div className="absolute inset-3 bg-[url('/background.svg')] bg-cover" />
          <div className="absolute bottom-2 left-0 right-0 text-center text-xs font-medium">Travel</div>
          <div className="absolute -top-3 -left-3 w-5 h-5 rounded-full bg-blue-400 shadow-xl" />
        </div>
        <div className="relative w-40 h-44 bg-white shadow-2xl rotate-[3deg]">
          <div className="absolute inset-3 bg-gradient-to-br from-pink-200 to-purple-300" />
          <div className="absolute bottom-2 left-0 right-0 text-center text-xs font-medium">Lifestyle</div>
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-gray-300 shadow-xl" />
        </div>
        <div className="relative w-40 h-44 bg-white shadow-2xl rotate-[8deg]">
          <div className="absolute inset-3 bg-gradient-to-br from-emerald-200 to-teal-300" />
          <div className="absolute bottom-2 left-0 right-0 text-center text-xs font-medium">Relaxation</div>
          <div className="absolute -top-3 -right-3 w-5 h-5 rounded-full bg-gray-400 shadow-xl" />
        </div>
      </div>

      {/* Connecting strings between Polaroids */}
      <svg className="absolute bottom-[140px] left-0 right-0" height="80" width="100%">
        <line x1="35%" y1="20" x2="50%" y2="40" stroke="#3b82f6" strokeWidth="3" />
        <line x1="50%" y1="40" x2="65%" y2="20" stroke="#3b82f6" strokeWidth="3" />
      </svg>
    </div>
  );
}