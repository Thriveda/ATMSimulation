import { useState, useEffect } from 'react'


function WithdrawPage() {

    const [user, setUser] = useState(null)
    const [withdrawAmount, setWithdrawAmount] = useState('')
    const [message, setMessage] = useState('')
    const [isError, setIsError] = useState(false)
    const [loading, setLoading] = useState(true)



    useEffect(() => {
        fetch('http://localhost:3000/api/account')
            .then(res => res.json())
            .then(data => {
                if (data.error) {
                    setIsError(true)
                    setMessage(data.error)
                } else {
                    setUser(data)
                }
                setLoading(false)
            })
            .catch(err => {
                setIsError(true)
                setMessage("Failed to connect to server.")
                setLoading(false)
            })
    }, [])

    const handleWithdraw = async () => {
        setMessage('')
        setIsError(false)

        if (!withdrawAmount || isNaN(withdrawAmount) || Number(withdrawAmount) <= 0) {
            setIsError(true)
            setMessage('Please enter a valid positive amount.')
            return;
        }

        try {
            const res = await fetch('http://localhost:3000/api/withdraw', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ amountToWithdraw: Number(withdrawAmount) })
            })

            const data = await res.json()

            if (!res.ok) {
                setIsError(true)
                setMessage(data.error || 'Amount cannot be withdrawn')
            } else {
                setIsError(false)
                setMessage(data.message)
                setUser(prev => ({ ...prev, amount: data.newBalance }))
                setWithdrawAmount('')
            }
        } catch (err) {
            setIsError(true)
            setMessage('Failed to process transaction.')
        }
    }

    if (loading) return (
        <div className="min-h-screen flex items-center justify-center bg-white">
            <div className="flex flex-col items-center">
                <div className="w-8 h-8 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin mb-4"></div>
                <p className="text-slate-400 font-medium tracking-wide">Initializing ATM...</p>
            </div>
        </div>
    )

    return (
        <div className="min-h-screen flex flex-col md:flex-row bg-white font-sans text-slate-800">

            {/* Left Sidebar / Branding Area */}
            <div className="md:w-1/3 lg:w-2/5 bg-indigo-50/50 p-10 md:p-16 flex flex-col justify-between border-b md:border-b-0 md:border-r border-indigo-100/30">
                <div>
                    <div className="flex items-center gap-3 mb-16">
                        <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-200">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <span className="text-xl font-bold tracking-tight text-indigo-950">FastCash ATM</span>
                    </div>

                    <h1 className="text-4xl md:text-5xl font-light text-slate-800 leading-tight mb-6">
                        Welcome back,<br />
                        <span className="font-semibold text-indigo-950 mt-2 block">{user?.username || 'Guest'}</span>
                    </h1>
                    <p className="text-slate-500 text-lg leading-relaxed">
                        Manage your funds securely and instantly from your personalized dashboard.
                    </p>
                </div>

                <div className="mt-12 p-6 bg-white rounded-2xl shadow-sm border border-indigo-50">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Connected Account</p>
                    <div className="flex justify-between items-end">
                        <span className="text-2xl font-medium font-mono text-slate-700">•••• {user?.account_number?.slice(-4) || '••••'}</span>
                        <span className="px-3 py-1 bg-emerald-50 text-emerald-600 text-xs font-bold rounded-full border border-emerald-100">ACTIVE</span>
                    </div>
                </div>
            </div>

            {/* Right Main Area */}
            <div className="md:w-2/3 lg:w-3/5 p-10 md:p-16 lg:p-24 flex flex-col justify-center bg-white relative">
                <div className="max-w-xl w-full mx-auto">

                    {/* Balance Section */}
                    <div className="mb-16">
                        <p className="text-sm font-bold text-slate-400 uppercase tracking-[0.2em] mb-4">Available Balance</p>
                        <div className="flex items-start text-slate-900">
                            <span className="text-4xl font-light mt-2 mr-2 text-slate-400">$</span>
                            <span className="text-[5rem] md:text-[6rem] leading-none font-light tracking-tighter">
                                {user?.amount?.toFixed(2) || '0.00'}
                            </span>
                        </div>
                    </div>

                    <hr className="border-slate-100 mb-12" />

                    {/* Action Section */}
                    <div>
                        <h2 className="text-2xl font-semibold text-slate-800 mb-8">Withdraw Funds</h2>

                        {message && (
                            <div className={`mb-8 p-5 rounded-2xl text-sm font-medium flex items-center gap-3 ${isError ? 'bg-red-50 text-red-700 border border-red-100' : 'bg-emerald-50 text-emerald-700 border border-emerald-100'}`}>
                                <div className={`w-2 h-2 rounded-full shrink-0 ${isError ? 'bg-red-500' : 'bg-emerald-500'}`}></div>
                                {message}
                            </div>
                        )}

                        <div className="flex flex-col md:flex-row gap-4 items-end">
                            <div className="w-full">
                                <label htmlFor="amount" className="block text-sm font-medium text-slate-500 mb-3 ml-1">
                                    Enter withdrawal amount
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                                        <span className="text-slate-400 text-xl font-light">$</span>
                                    </div>
                                    <input
                                        type="text"
                                        name="amount"
                                        id="amount"
                                        className="block w-full pl-12 pr-6 py-5 bg-slate-50 border-2 border-slate-100 rounded-2xl text-2xl text-slate-800 font-medium focus:bg-white focus:outline-none focus:border-indigo-400 focus:ring-4 focus:ring-indigo-50 transition-all placeholder:text-slate-300"
                                        placeholder="0.00"
                                        value={withdrawAmount}
                                        onChange={(e) => setWithdrawAmount(e.target.value)}
                                        autoComplete="off"
                                    />
                                </div>
                            </div>

                            <button
                                onClick={handleWithdraw}
                                disabled={loading || !withdrawAmount}
                                className="w-full md:w-auto shrink-0 md:min-w-[180px] h-[76px] flex justify-center items-center px-8 border border-transparent rounded-2xl shadow-lg shadow-indigo text-lg font-bold text-white bg-indigo-600 hover:bg-indigo-700  focus:ring-4 focus:ring-indigo-100 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                Withdraw
                            </button>
                        </div>
                    </div>

                </div>
            </div>

        </div>
    )

}

export default WithdrawPage


