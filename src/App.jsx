import {useEffect, useState } from 'react'
import bgImage from './assets/bgImage.jpg'
import useCurrencyInfo from './hooks/useCurrencyInfo.js'
import { InputBox } from './Components/index.js'
function App() {
  const [amount, setAmount] = useState(0);
  const [from, setFrom] = useState("USD")
  const [to, setTo] = useState("INR")
  const [convertedAmount,setConvertedAmount]=useState(0)
  const currencyInfo = useCurrencyInfo(from)
  const options = Object.keys(currencyInfo)
  const swap = () => {
    setFrom(to)
    setTo(from)

    setAmount(convertedAmount )
    setConvertedAmount(amount)
  }

  useEffect(() => { 
    setConvertedAmount(amount*currencyInfo[to])
  }
  ,[amount,to,from,currencyInfo])
  return (
    <>
      <section id='background' className='flex flex-wrap justify-center items-center h-screen w-full bg-slate-500 back bg-cover' style={{backgroundImage:`url(${bgImage})`}}>
        <div id='currency-converter-panel'
          className=' flex justify-center items-center h-100 w-150 bg-gray-700/60 rounded-xl'> 
          <div className='flex-col flex justify-center items-center bg-blue-800/80 h-[90%] w-[90%] m-auto rounded-xl'>
            <InputBox label="From"
              amount={amount}
              currencyOptions={options}
              onCurrencyChange={(currency) => {
                setFrom(currency)
              }}
              selectCurrency={from}
              onAmountChange={(amount) => setAmount(amount)}
              excludedCurrency={to}
            />
            <button
              onClick={swap}
              className='bg-indigo-400 rounded-xl w-40 absolute translate-y-0.8 h-8 border-2 border-indigo-700'>Swap
            </button>
            <InputBox label="To"
              amount={convertedAmount}
              currencyOptions={options}
              onCurrencyChange={(currency) => {
                setTo(currency)
              }}
              selectCurrency={to}
              excludedCurrency={from}
            />
          </div>
          

        </div>
     </section>
    </>
  )
}

export default App
