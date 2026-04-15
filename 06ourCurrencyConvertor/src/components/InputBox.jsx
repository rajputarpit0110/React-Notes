import { useState, useId } from "react"

export default function InputBox() {

    const keys = ["AED","AFN","ALL","AMD","ANG","AOA","ARS","AUD","AWG","AZN","BAM","BBD","BDT","BGN","BHD","BIF","BMD","BND","BOB","BRL","BSD","BTN","BWP","BYN","BZD","CAD","CDF","CHF","CLP","CNY","COP","CRC","CUP","CVE","CZK","DJF","DKK","DOP","DZD","EGP","ERN","ETB","EUR","FJD","FKP","GBP","GEL","GHS","GIP","GMD","GNF","GTQ","GYD","HKD","HNL","HTG","HUF","IDR","ILS","INR","IQD","IRR","ISK","JMD","JOD","JPY","KES","KGS","KHR","KMF","KPW","KRW","KWD","KYD","KZT","LAK","LBP","LKR","LRD","LSL","LYD","MAD","MDL","MGA","MKD","MMK","MNT","MOP","MRU","MUR","MVR","MWK","MXN","MYR","MZN","NAD","NGN","NIO","NOK","NPR","NZD","OMR","PAB","PEN","PGK","PHP","PKR","PLN","PYG","QAR","RON","RSD","RUB","RWF","SAR","SBD","SCR","SDG","SEK","SGD","SHP","SLE","SOS","SRD","SSP","STN","SYP","SZL","THB","TJS","TMT","TND","TOP","TRY","TTD","TWD","TZS","UAH","UGX","USD","UYU","UZS","VED","VND","VUV","WST","XAF","XCD","XOF","XPF","YER","ZAR","ZMW","ZWG"]

    const [inputValue, setInputValue] = useState("0")
    const [outputValue, setOutputValue] = useState("0")
    const [fromCurrency, setFromCurrency] = useState("USD")
    const [toCurrency, setToCurrency] = useState("INR")


    const fetchData = () => {
        fetch(`https://apilayer.net/api/live?access_key=585719c71d817ab0afeb7aaa7f63d6a6&currencies=${toCurrency}&source=${fromCurrency}&format=1`)
            .then((res) => res.json())
            .then((res) => {
                const rate = res.quotes[fromCurrency + toCurrency]
                setOutputValue(rate * inputValue)
            })
    }

    return (
        <div className="flex flex-col justify-center items-center rounded-3xl p-10 backdrop-blur-xl bg-white/10 border border-white/20 shadow-2xl w-130">

            <div className="w-full bg-white/80 flex flex-col gap-2 p-4 rounded-xl shadow-inner">
                <label className="text-gray-600 text-sm font-medium">From</label>

                <select
                    className="bg-white text-black rounded-lg p-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    onChange={(e) => setFromCurrency(e.target.value)}
                >
                    {keys.map((e) => (
                        <option key={e} value={e}>{e}</option>
                    ))}
                </select>

                <input
                    type="number"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    className="bg-white text-black h-10 rounded-lg px-3 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
            </div>

            <div className="w-full bg-white/80 flex flex-col gap-2 p-4 rounded-xl shadow-inner mt-4">
                <label className="text-gray-600 text-sm font-medium">To</label>

                <select
                    className="bg-white text-black rounded-lg p-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    onChange={(e) => setToCurrency(e.target.value)}
                >
                    {keys.map((e) => (
                        <option key={e} value={e}>{e}</option>
                    ))}
                </select>

                <input
                    type="number"
                    value={outputValue}
                    readOnly
                    className="bg-white text-black h-10 rounded-lg px-3 border border-gray-300"
                />
            </div>

            <button
                onClick={fetchData}
                className="mt-6 w-full h-12 rounded-xl bg-linear-to-r from-blue-500 to-indigo-600 text-white font-semibold shadow-lg hover:scale-105 transition-all"
            >
                Convert
            </button>

        </div>
    )
}