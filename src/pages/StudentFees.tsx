import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Receipt, CreditCard, CheckCircle2, AlertTriangle, TrendingDown, QrCode, ChevronRight, Lock } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { PayPalScriptProvider, PayPalButtons } from "@paypal/react-paypal-js";

export default function StudentFees() {
    const [isPaid, setIsPaid] = useState(false);
    const [isProcessing, setIsProcessing] = useState(false);
    const [showPaymentModal, setShowPaymentModal] = useState(false);
    const [paymentMethod, setPaymentMethod] = useState<"upi" | "card" | null>(null);

    const handleActualPayment = () => {
        setIsProcessing(true);
        // Simulate a network request
        setTimeout(() => {
            setIsPaid(true);
            setIsProcessing(false);
            setShowPaymentModal(false);
            toast.success("Payment Successful!", {
                description: "Your fee has been paid successfully.",
            });
        }, 2000);
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-display font-bold text-foreground">My Fees</h2>
                    <p className="text-muted-foreground mt-1">Manage and pay your outstanding academic fees.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="shadow-sm border-border/50">
                    <CardHeader className="pb-4 border-b">
                        <CardTitle className="text-lg flex items-center gap-2">
                            <Receipt className="h-5 w-5 text-primary" />
                            Fee Details
                        </CardTitle>
                        <CardDescription>Breakdown of your current semester fees.</CardDescription>
                    </CardHeader>
                    <CardContent className="pt-6 space-y-4">
                        <div className="flex justify-between items-center py-2 border-b">
                            <span className="text-muted-foreground">Tuition Fee</span>
                            <span className="font-medium">₹45,000</span>
                        </div>
                        <div className="flex justify-between items-center py-2 border-b">
                            <span className="text-muted-foreground">Library Fee</span>
                            <span className="font-medium">₹2,500</span>
                        </div>
                        <div className="flex justify-between items-center py-2 border-b">
                            <span className="text-muted-foreground">Lab Fee</span>
                            <span className="font-medium">₹5,000</span>
                        </div>
                        <div className="flex justify-between items-center py-2 border-b">
                            <span className="text-muted-foreground">Miscellaneous</span>
                            <span className="font-medium">₹1,500</span>
                        </div>
                        <div className="flex justify-between items-center pt-2 font-bold text-lg">
                            <span>Total Amount</span>
                            <span>₹54,000</span>
                        </div>
                    </CardContent>
                </Card>

                <div className="space-y-6">
                    <Card className={`shadow-sm border-border/50 ${isPaid ? 'bg-success/5' : 'bg-destructive/5'}`}>
                        <CardContent className="p-6 flex items-center gap-4">
                            <div className={`p-4 rounded-full ${isPaid ? 'bg-success/10 text-success' : 'bg-destructive/10 text-destructive'}`}>
                                {isPaid ? <CheckCircle2 className="h-6 w-6" /> : <AlertTriangle className="h-6 w-6" />}
                            </div>
                            <div>
                                <p className="text-sm font-medium text-muted-foreground">Payment Status</p>
                                <div className="flex items-center gap-3">
                                    <h3 className="text-2xl font-bold">{isPaid ? 'Paid' : 'Pending'}</h3>
                                    <Badge variant="outline" className={isPaid ? "border-success/50 text-success bg-success/10" : "border-destructive/50 text-destructive bg-destructive/10"}>
                                        {isPaid ? "Cleared" : "Requires Action"}
                                    </Badge>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {!isPaid && (
                        <Card className="shadow-sm border-border/50 bg-card">
                            <CardHeader>
                                <CardTitle className="text-lg">Make a Payment</CardTitle>
                                <CardDescription>Securely pay your fees online.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <button
                                    onClick={() => setShowPaymentModal(true)}
                                    disabled={isProcessing}
                                    className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground px-4 py-3 rounded-lg hover:bg-primary/90 transition-colors font-semibold disabled:opacity-70"
                                >
                                    <CreditCard className="w-5 h-5" />
                                    {isProcessing ? "Processing Payment..." : "Pay ₹54,000 Now"}
                                </button>
                                <p className="text-xs text-center text-muted-foreground mt-4">
                                    Secured by Stripe. We accept all major credit cards and UPI.
                                </p>
                            </CardContent>
                        </Card>
                    )}

                    {isPaid && (
                        <Card className="shadow-sm border-border/50 bg-card">
                            <CardContent className="p-6 flex flex-col items-center justify-center text-center space-y-3">
                                <CheckCircle2 className="h-12 w-12 text-success" />
                                <div>
                                    <h3 className="font-bold text-lg">Payment Complete</h3>
                                    <p className="text-sm text-muted-foreground mt-1">Your fees for the current semester have been cleared. You can download your receipt.</p>
                                </div>
                                <button className="mt-2 flex items-center gap-2 text-primary hover:text-primary/80 transition-colors text-sm font-medium border border-primary/20 px-4 py-2 rounded-lg bg-primary/5">
                                    <TrendingDown className="w-4 h-4" />
                                    Download Receipt
                                </button>
                            </CardContent>
                        </Card>
                    )}
                </div>
            </div>

            <Dialog open={showPaymentModal} onOpenChange={(open) => {
                if (!open && !isProcessing) {
                    setShowPaymentModal(false);
                    setTimeout(() => setPaymentMethod(null), 300);
                }
            }}>
                <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                        <DialogTitle>{paymentMethod === null ? "Select Payment Method" : paymentMethod === "upi" ? "Pay with UPI" : "Pay with Card"}</DialogTitle>
                        <DialogDescription>
                            Complete your payment of ₹54,000 securely.
                        </DialogDescription>
                    </DialogHeader>

                    {paymentMethod === null && (
                        <div className="flex flex-col gap-3 py-4">
                            <button
                                onClick={() => setPaymentMethod("upi")}
                                className="flex items-center justify-between p-4 border border-border rounded-lg hover:border-primary hover:bg-primary/5 transition-colors"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-primary/10 rounded-full text-primary">
                                        <QrCode className="w-5 h-5" />
                                    </div>
                                    <div className="text-left">
                                        <h4 className="font-semibold text-foreground">UPI (GPay, PhonePe, Paytm)</h4>
                                        <p className="text-xs text-muted-foreground mt-0.5">Pay using any UPI app</p>
                                    </div>
                                </div>
                                <ChevronRight className="w-5 h-5 text-muted-foreground" />
                            </button>
                            <button
                                onClick={() => setPaymentMethod("card")}
                                className="flex items-center justify-between p-4 border border-border rounded-lg hover:border-primary hover:bg-primary/5 transition-colors"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-primary/10 rounded-full text-primary">
                                        <CreditCard className="w-5 h-5" />
                                    </div>
                                    <div className="text-left">
                                        <h4 className="font-semibold text-foreground">Pay Online (Cards / PayPal)</h4>
                                        <p className="text-xs text-muted-foreground mt-0.5">Visa, Mastercard, PayPal & more via Sandbox</p>
                                    </div>
                                </div>
                                <ChevronRight className="w-5 h-5 text-muted-foreground" />
                            </button>
                        </div>
                    )}

                    {paymentMethod === "upi" && (
                        <div className="flex flex-col gap-4 py-4 items-center">
                            <div className="text-center rounded-lg p-4 bg-primary/5 w-full flex flex-col items-center">
                                <h3 className="font-semibold mb-2">Scan to Pay via UPI</h3>
                                <div className="bg-white p-2 rounded-lg border shadow-sm">
                                    {/* Using a public QR generator for the UPI link */}
                                    <img 
                                        src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent("upi://pay?pa=your-upi-id-here@bank&pn=Institute Name&tn=Semester Fees&am=54000.00&cu=INR")}`} 
                                        alt="UPI QR Code" 
                                        className="w-40 h-40" 
                                    />
                                </div>
                                <p className="text-sm mt-3 font-medium text-muted-foreground">Amount: <span className="text-foreground font-bold">₹54,000</span></p>
                                <p className="text-xs text-muted-foreground mt-1">Scan with GPay, PhonePe, Paytm, etc.</p>
                            </div>
                            
                            <div className="w-full flex items-center justify-center gap-2 text-xs text-muted-foreground my-1">
                                <div className="h-px bg-border flex-1"></div>
                                <span>OR</span>
                                <div className="h-px bg-border flex-1"></div>
                            </div>

                            <a 
                                href="upi://pay?pa=your-upi-id-here@bank&pn=Institute Name&tn=Semester Fees&am=54000.00&cu=INR"
                                className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground px-4 py-2.5 rounded-lg hover:bg-primary/90 transition-colors font-semibold"
                                onClick={() => {
                                    // You would typically verify the payment on the backend here using webhooks or polling
                                    // For now, we simulate the payment confirmation if they click it
                                    setTimeout(() => handleActualPayment(), 5000)
                                }}
                            >
                                <QrCode className="w-4 h-4" />
                                Open UPI App
                            </a>
                            <button onClick={handleActualPayment} className="text-xs text-center text-primary hover:underline mt-1 bg-transparent border-0">Simulate Payment Success (For Testing)</button>
                            <button onClick={() => setPaymentMethod(null)} disabled={isProcessing} className="text-sm text-center text-muted-foreground hover:text-foreground mt-2">Back to methods</button>
                        </div>
                    )}

                    {paymentMethod === "card" && (
                        <div className="flex flex-col gap-4 py-4 w-full">
                            <PayPalScriptProvider options={{ clientId: "test", currency: "USD" }}>
                                <div className="w-full z-10 px-1 py-1 relative min-h-[160px]">
                                    <PayPalButtons
                                        style={{ layout: "vertical", shape: "rect" }}
                                        createOrder={(data, actions) => {
                                            return actions.order.create({
                                                intent: "CAPTURE",
                                                purchase_units: [
                                                    {
                                                        amount: {
                                                            currency_code: "USD",
                                                            value: "650.00",
                                                        },
                                                        description: "Semester Fees Payment ₹54,000",
                                                    },
                                                ],
                                            });
                                        }}
                                        onApprove={(data, actions) => {
                                            return actions.order!.capture().then((details) => {
                                                setIsPaid(true);
                                                setShowPaymentModal(false);
                                                toast.success("Payment Successful!", {
                                                    description: `Thanks ${details.payer?.name?.given_name || 'Student'}, your fee has been paid securely.`,
                                                });
                                            });
                                        }}
                                        onError={() => {
                                            toast.error("Payment Error", {
                                                description: "The payment popup was closed or there was an issue processing the payment.",
                                            });
                                        }}
                                    />
                                </div>
                            </PayPalScriptProvider>
                            <button onClick={() => setPaymentMethod(null)} disabled={isProcessing} className="text-sm text-center text-muted-foreground hover:text-foreground mt-2">Cancel & Back to methods</button>
                        </div>
                    )}
                </DialogContent>
            </Dialog>
        </div>
    );
}
