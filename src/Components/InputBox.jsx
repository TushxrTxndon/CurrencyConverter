import React, { useId } from 'react'

export default function InputBox({
    label,
    amount,
    onAmountChange,
    onCurrencyChange,
    currencyOptions = [],
    selectCurrency = "USD",
    excludedCurrency

}) {
    const id = useId();
    return (
        <>
            <div className='w-[90%] bg-white p-3 rounded-lg text-sm m-2'>
                <div className="w-full">
  <label
    htmlFor={id}
    className="text-zinc-900 font-bold block mb-2"
  >
    {label}
  </label>

  <div className="flex gap-4 items-center">
    <input
      id={id}
      type="text"
      inputMode="decimal"
      value={amount}
      onChange={(e) =>
        onAmountChange &&
        onAmountChange(Number(e.target.value))
      }
      className="
        flex-1
        border-2 border-amber-400
        outline-none
        bg-amber-200/50
        rounded-2xl
        h-10
        px-2
      "
    />

    <select
      value={selectCurrency}
      onChange={(e) =>
        onCurrencyChange &&
        onCurrencyChange(e.target.value)
      }
      className="
        w-28
        h-10
        px-2
        rounded-xl
        border-2 border-amber-400
        bg-amber-200/50
      "
    >
                            {currencyOptions
                                .filter((currency)=>currency!==excludedCurrency)
                                .map((currency) => (
        <option key={currency} value={currency}>
          {currency}
        </option>
      ))}
    </select>
  </div>
</div>
          </div>
        </>
    )

}