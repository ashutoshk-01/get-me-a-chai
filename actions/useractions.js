"use server"

import Razorpay from 'razorpay';
import Payment from '@/models/Payment';
import connectDb from '@/db/connectDb';
import User from '@/models/User';

export const initiate = async (amount, to_user, paymentForm) => {
  try {
    await connectDb();
    
    const user = await User.findOne({username: to_user})
    const secret = user.razorpaysecret;
    const razorpayid = user.razorpayid;
    if (!razorpayid || !secret) {
      throw new Error('Razorpay API keys are not configured. Please check your environment variables.');
    }

    console.log('Initializing Razorpay with:', {
      keyId: razorpayid ? 'Present' : 'Missing',
      keySecret: secret ? 'Present' : 'Missing'
    });

    const instance = new Razorpay({
      key_id: razorpayid,
      key_secret:secret,
    });

    const options = {
      amount: parseInt(amount || "0", 10),
      currency: "INR",
    };

    const order = await instance.orders.create(options);

    await Payment.create({
      oid: order.id,
      amount: amount / 100,
      to_user: to_user,
      name: paymentForm.name,
      message: paymentForm.message,
    });


    return {
        order : order,
        key_id : razorpayid,
    };
  } catch (error) {
    console.error("Payment initiation error:", error);
    throw new Error("Payment initiation failed");
  }
};

export const fetchUser = async(username) => {
    await connectDb();
    let u = await User.findOne({username : username}).lean();
    return JSON.parse(JSON.stringify(u));
    
}

export const fetchPayments = async(username) =>{
  await connectDb();
  let p = await Payment.find({to_user : username , done : true}).sort({amount : -1}).lean();
  p = JSON.parse(JSON.stringify(p));
  return p;
}

export const updateProfile = async(data, oldusername) =>{
  
  await connectDb();
  let ndata = Object.fromEntries(data);
  if(oldusername !== ndata.username){
    let u = await User.findOne({username : ndata.username});
    if(u){
      throw new Error("Username already exists");
    }
  }

  await User.updateOne({email : ndata.email} , ndata);
}