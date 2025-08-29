import { NextResponse } from 'next/server';
import { validatePaymentVerification } from 'razorpay/dist/utils/razorpay-utils';
import connectDb from '@/db/connectDb';
import Payment from '@/models/Payment';
import { SuffixPathnameNormalizer } from 'next/dist/server/normalizers/request/suffix';
import User from '@/models/User';

export const POST = async (request) => {
    await connectDb();

    let formData = await request.formData();
    let body = Object.fromEntries(formData);

    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = body;
    
    let p = await Payment.findOne({ oid: razorpay_order_id });
    
    if (!p) {
        return NextResponse.json({ error: "Payment not found" }, { status: 404 });
    }

    //fetch the secret of user who is getting the payment
    let user = await User.findOne({username: p.to_user});

    const secret = user.razorpaysecret;
    // Verify the payment
    let isValid;
    try {
        isValid = validatePaymentVerification(
            {
                "order_id": razorpay_order_id,
                "payment_id": razorpay_payment_id,
                
            },
            razorpay_signature,
            secret
        );
    } catch (err) {
        return NextResponse.json({ error: "Invalid payment verification attempt" }, { status: 400 });
    }

    if (isValid) {
        const updatedPayment = await Payment.findOneAndUpdate(
            { oid: razorpay_order_id },
            { done: true },
            { new: true }
        );
        return NextResponse.redirect(`${process.env.NEXT_PUBLIC_URL}/${updatedPayment.to_user}?paymentdone=true`);
    } else {
        return NextResponse.json({ error: "Payment verification failed" }, { status: 400 });
    }
};
