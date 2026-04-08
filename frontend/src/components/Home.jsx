import { Link } from 'react-router-dom'

function Home() {
    return (
        <div className="min-h-screen flex flex-col font-sans text-slate-800 bg-slate-900">

            {/* Navbar */}
            <nav className="w-full bg-slate-900/40 backdrop-blur-xl border-b border-white/10 fixed top-0 z-50">
                <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

                    {/* Logo & Name */}
                    <div className="flex items-center gap-2 sm:gap-3">
                        <div className="w-8 h-8 sm:w-10 sm:h-10 bg-indigo-600 rounded-lg sm:rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-900/50">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 sm:w-6 sm:h-6">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <span className="text-lg sm:text-xl font-bold tracking-tight text-white">FastCash ATM</span>
                    </div>

                    {/* Nav Links */}
                    <div className="flex items-center gap-6">
                        <Link
                            to="/withdraw"
                            className="px-4 py-1.5 sm:px-5 sm:py-2 text-sm sm:text-base bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-full shadow-lg shadow-indigo-600/30 transition-all active:scale-95"
                        >
                            Open Account
                        </Link>
                    </div>

                </div>
            </nav>

            {/* Hero Section */}
            <div
                className="flex-grow flex items-center justify-center relative"
                style={{
                    backgroundImage: "linear-gradient(rgba(15, 23, 42, 0.75), rgba(15, 23, 42, 0.9)), url('/bg.png')",
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundAttachment: 'fixed'
                }}
            >
                <div className="text-center px-6 max-w-4xl z-10 pt-20">
                    <div className="inline-block px-3 py-1 sm:px-4 sm:py-1.5 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-200 text-xs sm:text-sm font-semibold tracking-wide mb-4 sm:mb-6">
                        WELCOME TO THE FUTURE OF BANKING
                    </div>

                    <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white mb-6 sm:mb-8 drop-shadow-2xl tracking-tighter leading-tight">
                        Your Wealth, <br />
                        <span className="text-indigo-400">Instantly Accessible.</span>
                    </h1>

                    <p className="text-lg sm:text-xl md:text-2xl text-slate-300 mb-8 sm:mb-12 font-light drop-shadow-md max-w-2xl mx-auto leading-relaxed px-2 sm:px-0">
                        Experience the most secure, private, and lightning-fast cash withdrawal system without any hidden fees or delays.
                    </p>

                    <Link
                        to="/withdraw"
                        className="inline-flex items-center justify-center gap-2 sm:gap-3 px-6 py-4 sm:px-10 sm:py-5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl sm:rounded-2xl text-base sm:text-lg shadow-[0_0_50px_rgba(79,70,229,0.4)] transition-all hover:-translate-y-1 hover:shadow-[0_0_60px_rgba(79,70,229,0.6)] active:translate-y-0"
                    >
                        Access ATM Dashboard
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                    </Link>
                </div>
            </div>

        </div>
    )
}

export default Home
