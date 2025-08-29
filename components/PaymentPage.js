"use client"
import React, { useState } from 'react'
import Script from 'next/script'
import { initiate } from '@/actions/useractions'
import { useSession } from 'next-auth/react'
import { fetchPayments } from '@/actions/useractions'
import { useEffect } from 'react'
import { fetchUser } from '@/actions/useractions'
import { useSearchParams } from 'next/navigation'
import { ToastContainer, toast , Bounce } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useRouter } from 'next/navigation'

const PaymentPage = ({ username }) => {

    const { data: session } = useSession()

    const handleChange = (e) => {
        setpaymentform({ ...paymentform, [e.target.name]: e.target.value })
        console.log(paymentform);
    }

    const [paymentform, setpaymentform] = useState({
        name: '',
        message: '',
        amount: ''
    })

    const [currentUser, setcurrentUser] = useState({})
    const [payments, setpayments] = useState([])
    const searchParams = useSearchParams()

    const router = useRouter();

    useEffect(() => {
        getData({ username })
    }, [])

    useEffect(() => {
      if(searchParams.get("paymentdone") == "true"){
          toast('Thanks for your donation', {
                    position: "top-right",
                    autoClose: 5000,
                    hideProgressBar: false,
                    closeOnClick: true,
                    pauseOnHover: true,
                    draggable: true,
                    progress: undefined,
                    theme: "light",
                    transition: Bounce,
                    });

                    router.push(`/${username}`)
      }

    }, [])
    
    const getData = async (params) => {
        let u = await fetchUser(username)
        setcurrentUser(u)
        let dbpayments = await fetchPayments(username)
        setpayments(dbpayments)
        console.log(currentUser);
        console.log(payments);
    }

    const pay = async (amount) => {
        let response = await initiate(amount, username, paymentform)
        let orderId = response.order.id
        const options = {
            key: currentUser.razorpayid,
            amount: amount,
            currency: 'INR',
            name: 'Get Me A Chai',
            description: 'Test Transaction',
            order_id: orderId,
            callback_url: `${process.env.NEXT_PUBLIC_URL}/api/razorpay`,
            prefill: {
                name: 'Gaurav Kumar',
                email: 'gaurav.kumar@example.com',
                contact: '7038879797'
            },
            theme: {
                color: '#F37254'
            },
        };

        const rzp = new Razorpay(options);
        rzp.open();
    }
    return (
        <>
            <Script src="https://checkout.razorpay.com/v1/checkout.js"></Script>

            {/* <body className='bg-[#000000] bg-[radial-gradient(#ffffff33_1px,#00091d_1px)] bg-[size:20px_20px]'>
            </body> */}
            <ToastContainer/>
            <div className='bg-[#000000] bg-[radial-gradient(#ffffff33_1px,#00091d_1px)] bg-[size:20px_20px]'></div>
            <div className='relative w-full '>
                <img className="object-cover w-full h-[350px]" src={currentUser ? currentUser.coverpic : "coverImage.jpeg"} alt="Cover Image" />
                <div className="absolute right-[45%] -bottom-14 w-[150px] h-[150px] rounded-full border-4 border-white overflow-hidden">
                    <img
                        className="w-full h-full object-cover "
                        src={currentUser ? currentUser.profilepic : "/avatar.gif"}
                        alt="Profile pic"
                    />
                </div>
            </div>
            <div className="info flex flex-col gap-2 justify-center items-center mt-18 ">
                <div className='text-lg font-bold '>
                    @{username}
                </div>

                <div className='text-slate-400'>
                    Creating Animated art for VTT's

                </div>

                <div className='text-slate-400'>
                    18,878 members . 100 posts . $18,360/release
                </div>

                <div className="payment flex gap-3 w-[80%] my-2 mt-11">
                    <div className="supporters w-1/2 bg-slate-900 rounded-lg p-10">
                        {/* show list of all the supporters as a leaderboard */}
                        <h2 className='text-2xl font-bold my-2 '>Supporters</h2>
                        <ul className='mx-5 text-lg'>
                            {payments.length == 0 && <p>No Payments Yet</p>}
                            {payments.map((payment, index) => {
                                return (
                                    <li key={index} className='my-4 text-white flex gap-2 items-center'>
                                        <img className='w-10' src="avatar.gif" alt="User Avatar" />
                                        <span>
                                            {payment.name} donated <span className="font-bold">₹{payment.amount}</span> with a message: <span className="font-bold">"{payment.message}"</span>
                                        </span>
                                    </li>
                                )
                            })}
                        </ul>
                    </div>
                    <div className='makePayment w-1/2 bg-slate-900 rounded-lg p-10'>
                        <h2 className='text-2xl font-bold my-2 '>Make a Payment</h2>
                        <p className='text-slate-400'>Support this creator by making a payment</p>
                        <div className='flex flex-col gap-3 mt-5'>
                            <input onChange={handleChange} value={paymentform.name} name="name" type="text" placeholder='Enter Name' className='bg-slate-800 rounded-lg p-3 text-white' />
                            <input onChange={handleChange} value={paymentform.message} name="message" type="text" placeholder='Enter Message' className='bg-slate-800 rounded-lg p-3 text-white' />
                            <input onChange={handleChange} value={paymentform.amount} name='amount' type="number" placeholder='Enter Amount' className='bg-slate-800 rounded-lg p-3 text-white' />
                            <button
                                onClick={async () => {
                                    await pay(paymentform.amount * 100);
                                    setpaymentform({ name: '', message: '', amount: '' });
                                }}
                                type="button"
                                className="text-white bg-gradient-to-br from-purple-800 to-blue-700 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2 disabled:from-slate-600"
                                disabled={
                                    paymentform.name.length < 3 ||
                                    paymentform.message.length < 4 ||
                                    !paymentform.amount
                                }>
                                Pay Now
                            </button>
                        </div>
                        <div className='flex items-center mt-5 gap-2'>
                            <button className='bg-slate-800 p-3  rounded-lg ' onClick={() => pay(1000)}>Pay ₹10</button>
                            <button className='bg-slate-800 p-3  rounded-lg ' onClick={() => pay(2000)}>Pay ₹20</button>
                            <button className='bg-slate-800 p-3  rounded-lg ' onClick={() => pay(3000)}>Pay ₹30</button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default PaymentPage