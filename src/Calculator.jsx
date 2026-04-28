import React, { useState } from 'react'

function Calculator() {
    const [price, setPrice] = useState("")
    const [discount, setDiscount] = useState("")
    const [newPrice, setNewPrice] = useState(null)
    const [savedPrice, setSavedPrice] = useState(null)

    const calculate = () => {
        if (price === "" || discount === "") {
            alert("Enter all fields")
            return
        }

        const discountPrice = (price * discount) / 100
        const amount = price - discountPrice

        setSavedPrice(discountPrice.toFixed(2))
        setNewPrice(amount.toFixed(2))
    }

    const reset = () => {
        setPrice("")
        setDiscount("")
        setNewPrice(null)
        setSavedPrice(null)
    }

    return (
        <div className='container-fluid min-vh-100 d-flex flex-column align-items-center '
            style={{ background: "linear-gradient(135deg, #667eea, #764ba2)" }}>

            <div className='text-center text-light mb-5 px-3 mt-4' style={{ maxWidth: "800px" }}>
                <h1 className='fw-bold' style={{ fontSize: "2.5rem", lineHeight: "1" }}>
                    Calculate your savings in seconds!
                </h1>
                <p className='mt-2 fs-5 opacity-75'>
                    The ultimate discount calculator at your fingertips.
                </p>
            </div>

            <div className='row w-100 justify-content-center g-4'>

                <div className='col-12 col-md-5'>
                    <div className='card shadow-lg border-0 p-4 text-center h-100 rounded-4'>
                        <img
                            src="https://png.pngtree.com/png-clipart/20220307/original/pngtree-hot-sale-up-to-40-off-png-png-image_7424249.png"
                            alt=""
                            className='img-fluid mx-auto'
                            style={{ maxHeight: "150px" }}
                        />

                        <h4 className='mt-3 fw-bold'>Enter Details</h4>

                        <input
                            type="number"
                            className='form-control mt-3'
                            placeholder='Amount (₹)'
                            value={price}
                            onChange={(e) => setPrice(e.target.value)}
                        />

                        <input
                            type="number"
                            className='form-control mt-3'
                            placeholder='Discount (%)'
                            value={discount}
                            onChange={(e) => setDiscount(e.target.value)}
                        />

                        <div className='d-flex gap-3 mt-4'>
                            <button
                                className='btn btn-warning w-100 fw-semibold'
                                onClick={calculate}>
                                Calculate
                            </button>

                            <button
                                className='btn btn-outline-dark w-100 fw-semibold'
                                onClick={reset}>
                                Reset
                            </button>
                        </div>
                    </div>
                </div>

                <div className='col-12 col-md-5'>
                    <div className='card shadow-lg border-0 p-4 text-center h-100 rounded-4'>
                        <img
                            src="https://cdn.dribbble.com/userupload/24984670/file/original-ab054b7dd96ca609a8b074660f049d76.gif"
                            alt=""
                            className='img-fluid mx-auto'
                            style={{ maxHeight: "150px" }}
                        />

                        <h3 className='mt-3 fw-bold'>Your Result</h3>

                        {newPrice !== null && (
                            <>
                                <div className='mt-4'>
                                    <h5 className='text-muted'>New Price</h5>
                                    <h2 className='text-success fw-bold'>₹{newPrice}</h2>
                                </div>

                                <div className='mt-3'>
                                    <h5 className='text-muted'>You Saved</h5>
                                    <h2 className='text-danger fw-bold'>₹{savedPrice}</h2>
                                </div>
                            </>
                        )}

                        {newPrice === null && (
                            <p className='text-muted mt-4'>
                                Enter values and click calculate
                            </p>
                        )}
                    </div>
                </div>

            </div>
        </div>
    )
}

export default Calculator